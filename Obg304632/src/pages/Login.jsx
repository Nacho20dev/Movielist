import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router";
import { loginUser } from "../features/authSlice";
import { toast } from "react-toastify";
import BootLoader from "../components/BootLoader";
import { Clapperboard, LogIn } from "lucide-react";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [isAccessing, setIsAccessing] = useState(false);
  // Accedemos directamente al slice 'auth' del estado global para obtener el estado de la sesión
  const { isAuthenticated, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      setIsAccessing(true);
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 2100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (status === "error" && error) {
      toast.error(`⚠️ ${error}`, {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
      });
    }
  }, [status, error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (usuario.trim() && password.trim()) {
      //llama a la API
      dispatch(loginUser({ usuario, password }));
    }
  };

  if (isAccessing) return <BootLoader />;

  // Lógica para el estado visual del botón
  const isButtonDisabled =
    !usuario.trim() || !password.trim() || status === "loading";

  return (
    <main className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg login-card p-4 animate-fade-in"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderTop: "4px solid #E50914",
          backgroundColor: "#141414",
        }}
      >
        <div className="card-body text-start">
          <div className="text-center mb-4">
            <h1
              className="app-title fw-bold d-flex align-items-center justify-content-center gap-2"
              style={{ color: "#ffffff" }}
            >
              <Clapperboard color="#E50914" size={40} strokeWidth={3} />{" "}
              MOVIELIST
            </h1>
            <p className="text-muted small text-uppercase fw-bold mt-2">
              Accedé a tus pelis
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold small text-white">
                Usuario
              </label>
              <input
                type="text"
                className="form-control bg-dark text-white border-secondary"
                placeholder="Ingresa tu usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold small text-white">
                Contraseña
              </label>
              <input
                type="password"
                className="form-control bg-dark text-white border-secondary"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
              style={{
                backgroundColor: "#E50914",
                color: "#ffffff",
                border: "none",
                transition: "all 0.3s ease",
                opacity: isButtonDisabled ? 0.5 : 1,
                cursor: isButtonDisabled ? "not-allowed" : "pointer",
              }}
              disabled={isButtonDisabled}
            >
              {status === "loading" ? (
                <span
                  className="spinner-border spinner-border-sm"
                  role="status"
                ></span>
              ) : (
                <>
                  <LogIn size={18} /> INGRESAR
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top border-secondary">
            <p className="text-muted small mb-0">
              ¿Primera vez en MovieList?{" "}
              <Link
                to="/registro"
                className="fw-bold text-decoration-none"
                style={{ color: "#E50914" }}
              >
                Suscribite ahora
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
