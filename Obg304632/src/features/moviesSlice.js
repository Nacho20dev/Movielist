import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://movielist.develotion.com";

// --- THUNKS

//OBTENER PELICULAS
export const fetchMovies = createAsyncThunk(
  "movies/fetch",
  async ({ apiKey, userId }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${API_URL}/peliculas.php?idUsuario=${userId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
        },
      );
      return res.data.peliculas || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.mensaje || "Error al cargar películas",
      );
    }
  },
);

//OBTENER CATEGORIAS
export const fetchCategorias = createAsyncThunk(
  "movies/categorias",
  async (apiKey, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/categorias.php`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      });
      return res.data.categorias || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.mensaje || "Error al cargar categorías",
      );
    }
  },
);

//AGREGAR PELICULAS
export const addMovie = createAsyncThunk(
  "movies/add",
  async (
    { nombre, idCategoria, fecha, apiKey, userId },
    { dispatch, rejectWithValue },
  ) => {
    try {
      const res = await axios.post(
        `${API_URL}/peliculas.php`,
        { nombre, idCategoria, fecha },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
        },
      );

      if (res.data.codigo === 200) {
        // Refresca la lista después de agregar
        dispatch(fetchMovies({ apiKey, userId }));
      }
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.mensaje || "Error al añadir película",
      );
    }
  },
);

//ELIMINAR PELICULA
export const deleteMovie = createAsyncThunk(
  "movies/delete",
  async ({ idMovie, apiKey }, { rejectWithValue }) => {
    try {
      const res = await axios.delete(`${API_URL}/peliculas/${idMovie}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      });

      // Si la API responde 200 pero el código interno es error
      if (res.data.codigo && res.data.codigo !== 200) {
        return rejectWithValue(res.data.mensaje);
      }

      return idMovie;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.mensaje || "Error al eliminar",
      );
    }
  },
);

// --- SLICE ---

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    peliculas: [],
    categorias: [],
    filtroFecha: "all", //Valor por defecto del filtro de fechas al iniciar la app.
    status: "idle",
    error: null,
  },
  reducers: {
    setFiltroFecha: (state, action) => {
      state.filtroFecha = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Casos de Películas
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = "success";
        state.peliculas = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Casos de Categorías
      .addCase(fetchCategorias.fulfilled, (state, action) => {
        state.categorias = action.payload;
      })
      .addCase(fetchCategorias.rejected, (state, action) => {
        console.error("Error categorías:", action.payload);
      })
      // Casos de Eliminación
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.peliculas = state.peliculas.filter(
          (p) => p.id !== action.payload,
        );
      });
  },
});

// --- SELECTORES

// --- SELECTORES BASE (Para alimentar a los memoizados)
const selectPelisBase = (state) => state.movies?.peliculas || [];
const selectCatsBase = (state) => state.movies?.categorias || [];
const selectFiltroBase = (state) => state.movies?.filtroFecha || "all";

// --- SELECTORES FINALES

export const selectFilteredMovies = createSelector(
  [selectPelisBase, selectFiltroBase],
  (peliculas, filtroFecha) => {
    const hoy = new Date();
    return peliculas.filter((p) => {
      if (filtroFecha === "all") return true; // Si el filtro es "all", omite la validación y muestra todas las películas.
      const fechaPeli = new Date(p.fechaEstreno || p.fecha);
      // Calcula la diferencia en días entre hoy y el estreno
      const diff = (hoy - fechaPeli) / (1000 * 60 * 60 * 24);
      // Aplica el límite de días según el filtro seleccionado (7 para semana, 30 para mes)
      return filtroFecha === "last-week" ? diff <= 7 : diff <= 30;
    });
  }
);

//acc = accumulator
export const selectMoviesChartData = createSelector(
  [selectPelisBase, selectCatsBase],
  (peliculas, categorias) => {
    // Si no hay datos, retorna un array vacío para que el gráfico no renderice nada
    if (!peliculas.length || !categorias.length) return [];
    const conteo = peliculas.reduce((acc, p) => {
      //mira cada pelicula, una por una
      acc[p.idCategoria] = (acc[p.idCategoria] || 0) + 1; //mira el id de la categoria actual y le suma 1
      return acc;
    }, {});
    return categorias
      .filter((cat) => conteo[cat.id] > 0) //Sirve para que el gráfico no muestre categorías que tienen cero películas.
      .map((cat) => ({ nombre: cat.nombre, cantidad: conteo[cat.id] })); // Mapea las categorías a un formato compatible con librerías de gráficos (nombre y valor)
  }
);

export const selectAgeStats = createSelector(
  [selectPelisBase, selectCatsBase],
  (peliculas, categorias) => {
    const idsM12 = categorias
      .filter((c) => c.edad_requerida > 12)
      .map((c) => c.id);
    // Filtra las películas cuyo ID de categoría pertenece al grupo de 'mayores de 12' y cuenta el total.
    const m12 = peliculas.filter((p) =>
      idsM12.includes(Number(p.idCategoria))
    ).length;
    return { countMayores12: m12, countResto: peliculas.length - m12 };
  }
);

export const selectFavoriteCategory = createSelector(
  [selectPelisBase, selectCatsBase],
  (peliculas, categorias) => {
    //Si la lista de películas está vacía o todavía no cargaron las categorías desde la API, el selector devuelve un valor por defecto
    if (!peliculas.length || !categorias.length)
      return { nombre: "---", emoji: "🎬" };
    const conteo = {};
    //Conteo de categorias de las peliculas que tengo agregadas
    peliculas.forEach(
      (p) => (conteo[p.idCategoria] = (conteo[p.idCategoria] || 0) + 1)
    );
    //Identifica el ID con el valor de conteo más alto (la categoría más frecuente)
    const idG = Object.keys(conteo).reduce(
      (a, b) => (conteo[a] > conteo[b] ? a : b),
      null
    );
    // Busca el objeto de la categoría completa que coincida con el ID ganador
    const encontrada = categorias.find((c) => c.id == idG);
    // Retorna el nombre y emoji, o el valor por defecto si no hay coincidencia
    return encontrada
      ? { nombre: encontrada.nombre, emoji: encontrada.emoji }
      : { nombre: "---", emoji: "🎬" };
  }
);
export const { setFiltroFecha } = moviesSlice.actions; //exporto la accion de filtrar fechas.Conecto la UI con la lógica de estado.
export default moviesSlice.reducer;
