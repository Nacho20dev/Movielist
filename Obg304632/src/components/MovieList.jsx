import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteMovie, selectFilteredMovies } from "../features/moviesSlice";
import { toast } from "react-toastify";
import { Trash2, Calendar, Tag, Clapperboard as MovieIcon } from "lucide-react";

const MovieList = () => {
  const dispatch = useDispatch();

  // Usamos el selector del MoviesSlice
  const peliculasFiltradas = useSelector(selectFilteredMovies);
  const { categorias = [] } = useSelector((state) => state.movies || {});
  const { apiKey } = useSelector((state) => state.auth || {});

  const handleDeleteClick = (id, nombre) => {
    toast.info(
      <div className="text-center">
        <p className="mb-2 text-white">
          ¿Eliminar <strong>{nombre}</strong>?
        </p>
        <div className="d-flex gap-2 justify-content-center">
          <button
            className="btn btn-sm fw-bold"
            style={{ backgroundColor: "#E50914", color: "white" }}
            onClick={() => {
              toast.dismiss();
              ejecutarEliminacion(id);
            }}
          >
            Eliminar
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => toast.dismiss()}
          >
            Cancelar
          </button>
        </div>
      </div>,
      { position: "top-center", autoClose: false, theme: "dark" },
    );
  };

  const ejecutarEliminacion = (id) => {
    const toastId = toast.loading("Eliminando...");
    dispatch(deleteMovie({ idMovie: id, apiKey }))
      .unwrap()
      .then(() => {
        toast.update(toastId, {
          render: "Película eliminada",
          type: "success",
          isLoading: false,
          autoClose: 2000,
          theme: "dark",
        });
      })
      .catch(() => {
        toast.update(toastId, {
          render: "Error al eliminar",
          type: "error",
          isLoading: false,
          autoClose: 2000,
        });
      });
  };

  const getNombreCategoria = (idCat) => {
    const categoria = categorias.find((c) => Number(c.id) === Number(idCat));
    return categoria ? `${categoria.emoji} ${categoria.nombre}` : "General";
  };

  if (peliculasFiltradas.length === 0) {
    return (
      <div
        className="text-center text-muted p-5 border border-secondary rounded mt-3"
        style={{ backgroundColor: "#141414" }}
      >
        <MovieIcon size={40} className="mb-3 opacity-25" />
        <p>No hay títulos en este período.</p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-2 mb-5">
      {peliculasFiltradas.map((movie) => (
        <div
          key={movie.id}
          className="movie-item d-flex justify-content-between align-items-center p-3"
          style={{
            backgroundColor: "#181818",
            borderRadius: "8px",
            borderLeft: "4px solid #E50914",
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <MovieIcon color="#E50914" size={24} />
            <div className="text-start">
              <div className="fw-bold text-white fs-5">{movie.nombre}</div>
              <div className="d-flex gap-3 align-items-center">
                <small className="text-muted d-flex align-items-center gap-1">
                  <Calendar size={12} /> {movie.fechaEstreno || movie.fecha}
                </small>
                <small className="text-muted d-flex align-items-center gap-1">
                  <Tag size={12} /> {getNombreCategoria(movie.idCategoria)}
                </small>
              </div>
            </div>
          </div>
          <button
            className="btn btn-link text-muted p-2"
            onClick={() => handleDeleteClick(movie.id, movie.nombre)}
          >
            <Trash2 size={20} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
