import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchCategorias, fetchMovies } from "../features/moviesSlice";
import { logout } from "../features/authSlice";
import { toast } from "react-toastify";
import { Film, AlertTriangle, Clapperboard, User } from "lucide-react";

// Componentes
import AddMovieForm from "../components/AddMovieForm";
import MovieList from "../components/MovieList";
import FilterByDate from "../components/FilterByDate";
import FavoriteCategoryCard from "../components/FavoriteCategoryCard";
import UserMoodCard from "../components/UserMoodCard";
import MoviesByCategoryChart from "../components/MoviesByCategoryChart";
import TypePercentageChart from "../components/TypePercentageChart";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status } = useSelector((state) => state.movies);
  const { usuario, apiKey, userId } = useSelector((state) => state.auth);

  const [showForm, setShowForm] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const activeToken = apiKey || localStorage.getItem("apiKey");
    const activeId = userId || localStorage.getItem("userId");

    if (activeToken && activeId) {
      // Lanzamos ambos fetches al mismo tiempo
      dispatch(fetchCategorias(activeToken));
      dispatch(fetchMovies({ apiKey: activeToken, userId: activeId }));
    } else {
      navigate("/");
    }
  }, [dispatch, apiKey, userId, navigate]);

  const confirmLogout = () => {
    dispatch(logout());
    toast.info("Sesión cerrada correctamente", { theme: "dark" });
    navigate("/");
  };

  // En lugar de retornar un bloque entero, usamos un overlay para no romper el layout
  return (
    <div className="dashboard-wrapper min-vh-100 bg-black text-white overflow-x-hidden">
      {/* Spinner de carga superpuesto */}
      {status === "loading" && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center bg-black"
          style={{ zIndex: 10000 }}
        >
          <div
            className="spinner-border text-danger mb-3"
            style={{ width: "3rem", height: "3rem" }}
          ></div>
          <h5 className="fw-bold text-uppercase">Sincronizando Catálogo...</h5>
        </div>
      )}

      {/* Modal de Logout */}
      {showLogoutModal && (
        <div
          className="custom-modal-overlay d-flex align-items-center justify-content-center"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 9999,
            backgroundColor: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(5px)",
          }}
        >
          <div
            className="bg-dark border border-secondary p-4 text-center rounded shadow-lg"
            style={{ maxWidth: "400px", backgroundColor: "#141414" }}
          >
            <AlertTriangle size={50} color="#E50914" className="mb-3" />
            <h4 className="fw-bold">¿QUIERES SALIR?</h4>
            <p className="text-muted small">
              Tendrás que volver a ingresar tus credenciales para ver tu lista.
            </p>
            <div className="d-flex gap-2 mt-4">
              <button
                className="btn btn-outline-light btn-sm flex-grow-1 fw-bold"
                onClick={() => setShowLogoutModal(false)}
              >
                CANCELAR
              </button>
              <button
                className="btn btn-danger btn-sm flex-grow-1 fw-bold"
                onClick={confirmLogout}
                style={{ backgroundColor: "#E50914" }}
              >
                SÍ, CERRAR SESIÓN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg px-2 px-md-3 mb-4 shadow-lg sticky-top"
        style={{ backgroundColor: "#000", borderBottom: "3px solid #E50914" }}
      >
        {" "}
        <div className="container-fluid">
          <span className="navbar-brand text-white fs-3 fw-bold d-flex align-items-center gap-2">
            <Clapperboard color="#E50914" size={35} strokeWidth={2.5} />
            <span style={{ letterSpacing: "1px" }}>MOVIELIST</span>
          </span>
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-sm-flex align-items-center gap-2 bg-dark px-3 py-1 rounded-pill border border-secondary">
              <User size={16} color="#E50914" />
              <span className="text-white small fw-bold">
                {usuario?.toUpperCase() || "USUARIO"}
              </span>
            </div>
            <button
              className="btn btn-danger btn-sm px-3 fw-bold shadow"
              onClick={() => setShowLogoutModal(true)}
              style={{ backgroundColor: "#E50914" }}
            >
              SALIR
            </button>
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <div className="row mb-4">
          <div className="col-12">
            <div className="p-4 bg-dark rounded border border-secondary d-flex justify-content-between align-items-center shadow-sm">
              <div className="d-flex align-items-center gap-3">
                <Film size={32} color="#E50914" />
                <h4 className="m-0 fw-bold">Mi Cartelera</h4>
              </div>
              <button
                className={`btn fw-bold px-4 ${showForm ? "btn-outline-light" : "btn-danger"}`}
                onClick={() => setShowForm(!showForm)}
                style={!showForm ? { backgroundColor: "#E50914" } : {}}
              >
                {showForm ? "CERRAR" : "AÑADIR TÍTULO"}
              </button>
            </div>
            {showForm && (
              <div className="mt-3 animate-fade-in">
                <AddMovieForm onMovieAdded={() => setShowForm(false)} />
              </div>
            )}
          </div>
        </div>

        {/* Analíticas */}
        <div className="row g-4 mb-4">
          <div className="col-lg-7">
            <div
              className="p-4 bg-dark rounded border border-secondary h-100 shadow-sm"
              style={{ minHeight: "350px" }}
            >
              <h6 className="text-uppercase small fw-bold text-muted mb-4 border-start border-danger border-3 ps-2">
                Distribución por Género
              </h6>
              <MoviesByCategoryChart />
            </div>
          </div>
          <div className="col-lg-5">
            <div
              className="p-4 bg-dark rounded border border-secondary h-100 shadow-sm"
              style={{ minHeight: "350px" }}
            >
              <h6 className="text-uppercase small fw-bold text-muted mb-4 border-start border-danger border-3 ps-2">
                Segmentación de Audiencia
              </h6>
              <TypePercentageChart />
            </div>
          </div>
        </div>

        {/* Dash Cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <FilterByDate />
          </div>
          <div className="col-md-4">
            <FavoriteCategoryCard />
          </div>
          <div className="col-md-4">
            <UserMoodCard />
          </div>
        </div>

        {/* Lista de Películas */}
        <div className="row">
          <div className="col-12">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div
                style={{
                  width: "6px",
                  height: "30px",
                  backgroundColor: "#E50914",
                }}
              ></div>
              <h3 className="m-0 fw-bold text-uppercase">Tu Biblioteca</h3>
            </div>
            <MovieList />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
