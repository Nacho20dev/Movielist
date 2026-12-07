import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMovie, fetchMovies } from "../features/moviesSlice";
import { toast } from "react-toastify";

const AddMovieForm = ({ onMovieAdded }) => {
  const dispatch = useDispatch();
  const { apiKey, userId } = useSelector((state) => state.auth);
  const { categorias, peliculas } = useSelector((state) => state.movies);

  const [form, setForm] = useState({ nombre: "", fecha: "", idCategoria: "" });
  const hoy = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validación de Fecha Futura
    if (form.fecha > hoy) {
      return toast.error(
        "📅 No puedes registrar una película que aún no se ha estrenado",
        {
          theme: "dark",
        },
      );
    }

    // 2. Validación de Duplicados por Nombre
    const existePelicula = peliculas.some(
      (p) => p.nombre.trim().toLowerCase() === form.nombre.trim().toLowerCase(),
    );

    if (existePelicula) {
      return toast.error(`🚫 "${form.nombre}" ya existe en tu colección`, {
        position: "top-center",
        theme: "dark",
      });
    }

    try {
      // Envía la nueva película a la API, espera la respuesta y 'desenvuelve' la promesa
      // para manejar el éxito o error directamente en este componente.
      await dispatch(addMovie({ ...form, apiKey })).unwrap();

      toast.success(`🎬 ¡${form.nombre} guardada con éxito!`, {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
      });

      setForm({ nombre: "", fecha: "", idCategoria: "" });

      if (onMovieAdded) onMovieAdded();

      dispatch(fetchMovies({ apiKey, userId }));
    } catch (err) {
      toast.error("❌ Error al guardar en el servidor", { theme: "dark" });
    }
  };

  const isInvalid = !form.nombre.trim() || !form.fecha || !form.idCategoria;

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3 bg-dark rounded border border-secondary shadow-lg"
      style={{ backgroundColor: "#141414" }}
    >
      <div className="mb-2">
        <label className="form-label small text-white fw-bold">
          Nombre de la Película
        </label>
        <input
          type="text"
          placeholder="Ej: Inception"
          className="form-control form-control-sm bg-dark text-white border-secondary shadow-none"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />
      </div>

      <div className="mb-2">
        <label className="form-label small text-white fw-bold">
          Fecha de Estreno
        </label>
        <input
          type="date"
          className="form-control form-control-sm bg-dark text-white border-secondary shadow-none"
          value={form.fecha}
          onChange={(e) => setForm({ ...form, fecha: e.target.value })}
        />
      </div>

      <div className="mb-3">
        <label className="form-label small text-white fw-bold">Categoría</label>
        <select
          className="form-select form-select-sm bg-dark text-white border-secondary shadow-none"
          value={form.idCategoria}
          onChange={(e) => setForm({ ...form, idCategoria: e.target.value })}
        >
          <option value="" className="bg-dark">
            Seleccioná...
          </option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id} className="bg-dark">
              {cat.emoji} {cat.nombre}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="btn btn-sm w-100 fw-bold"
        style={{
          backgroundColor: "#E50914",
          color: "#ffffff",
          border: "none",
          opacity: isInvalid ? 0.5 : 1,
          transition: "all 0.3s ease",
          cursor: isInvalid ? "not-allowed" : "pointer",
        }}
        disabled={isInvalid}
      >
        GUARDAR PELÍCULA
      </button>
    </form>
  );
};

export default AddMovieForm;
