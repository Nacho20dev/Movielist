import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import { registerUser } from "../features/authSlice";
import { toast } from "react-toastify";
import { Clapperboard, UserPlus } from "lucide-react";

const API_URL = "https://movielist.develotion.com";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Obtenemos el estado desde Redux
  const { status } = useSelector((state) => state.auth);

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [idPais, setIdPais] = useState("");
  const [paises, setPaises] = useState([]);

  // Carga de países
  useEffect(() => {
    const fetchPaises = async () => {
      try {
        const res = await axios.get(`${API_URL}/paises.php`);
        setPaises(res.data.paises || []);
      } catch (err) {
        toast.error("Error al conectar con el servidor de países");
      }
    };
    fetchPaises();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resultAction = await dispatch(
      registerUser({
        usuario,
        password,
        idPais: parseInt(idPais),
      }),
    );

    if (registerUser.fulfilled.match(resultAction)) {
      toast.success("¡Cuenta creada con éxito!", { theme: "dark" });
      navigate("/dashboard");
    } else {
      toast.error(`❌ ${resultAction.payload}`, { theme: "dark" });
    }
  };

  const isButtonDisabled =
    !usuario.trim() || !password.trim() || !idPais || status === "loading";

  return (
    <main className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card login-card p-4 shadow-lg"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderTop: "4px solid #E50914",
          backgroundColor: "#141414",
        }}
      >
        <div className="text-center mb-4">
          <h1
            className="app-title fw-bold d-flex align-items-center justify-content-center gap-2"
            style={{ color: "#ffffff" }}
          >
            <Clapperboard color="#E50914" size={40} strokeWidth={3} /> MOVIELIST
          </h1>
          <p className="text-muted small text-uppercase fw-bold mt-2">
            Creá tu perfil
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold text-white">
              Usuario
            </label>
            <input
              type="text"
              className="form-control bg-dark text-white border-secondary shadow-none"
              placeholder="Elige un nombre de usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold text-white">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control bg-dark text-white border-secondary shadow-none"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold text-white">
              Región / País
            </label>
            <select
              className="form-select bg-dark text-white border-secondary shadow-none"
              value={idPais}
              onChange={(e) => setIdPais(e.target.value)}
              required
            >
              <option value="" className="bg-dark">
                Seleccioná tu ubicación
              </option>
              {paises.map((p) => (
                <option key={p.id} value={p.id} className="bg-dark">
                  {p.nombre}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
            style={{
              backgroundColor: "#E50914",
              color: "#ffffff",
              border: "none",
              opacity: isButtonDisabled ? 0.5 : 1,
              transition: "all 0.3s ease",
              cursor: isButtonDisabled ? "not-allowed" : "pointer",
            }}
            disabled={isButtonDisabled}
          >
            {status === "loading" ? (
              <span className="spinner-border spinner-border-sm"></span>
            ) : (
              <>
                <UserPlus size={18} /> REGISTRARSE
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <p className="text-muted small mb-0">
            ¿Ya eres miembro?{" "}
            <Link
              to="/"
              className="fw-bold text-decoration-none"
              style={{ color: "#E50914" }}
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
