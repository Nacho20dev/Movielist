import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://movielist.develotion.com";

//createAsyncThunk es un método de Redux Toolkit. Su trabajo es gestionar los estados de esa petición (decirle a la app si la petición está cargando, si terminó bien o si falló).
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credenciales, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/login.php`, credenciales);
      if (response.data && response.data.codigo === 200) {
        return { ...response.data, nombreUsuario: credenciales.usuario };
      }
      return rejectWithValue(response.data.mensaje || "Error en login");
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.mensaje || "Error de conexión",
      );
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (datosRegistro, { dispatch, rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/usuarios.php`,
        datosRegistro,
      );
      if (response.data?.codigo === 200) {
        await dispatch(
          loginUser({
            usuario: datosRegistro.usuario,
            password: datosRegistro.password,
          }),
        );
        return response.data;
      }
      return rejectWithValue(response.data.mensaje || "Error al registrar");
    } catch (error) {
      return rejectWithValue("Error de red");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    apiKey: localStorage.getItem("apiKey") || null,
    userId: localStorage.getItem("userId") || null,
    usuario: localStorage.getItem("usuario") || null,
    isAuthenticated: !!localStorage.getItem("apiKey"),
    status: "idle", //En espera
  },
  reducers: {
    logout: (state) => {
      state.apiKey = null;
      state.userId = null;
      state.usuario = null;
      state.isAuthenticated = false;
      localStorage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const { token, nombreUsuario } = action.payload;
        if (token) {
          try {
            const payload = JSON.parse(window.atob(token.split(".")[1]));
            const idExtraido = payload.id;

            state.apiKey = token;
            state.userId = String(idExtraido);
            state.usuario = nombreUsuario;
            state.isAuthenticated = true;
            state.status = "success";

            localStorage.setItem("apiKey", token);
            localStorage.setItem("userId", String(idExtraido));
            localStorage.setItem("usuario", nombreUsuario);
          } catch (e) {
            console.error("Token inválido");
          }
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
