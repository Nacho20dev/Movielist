import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFiltroFecha } from "../features/moviesSlice";
import { Search } from "lucide-react";

const FilterByDate = () => {
  const dispatch = useDispatch();
  //Usamos el selector que está dentro de MoviesSlice
  const filtroActual = useSelector((state) => state.movies.filtroFecha);

  return (
    <div className="dashboard-action-card h-100 d-flex flex-column align-items-center justify-content-center p-4">
      <Search color="#E50914" size={32} className="mb-2" />
      <h6 className="text-muted small text-uppercase mb-3">Filtrar Catálogo</h6>
      <select
        className="form-select form-select-sm bg-dark text-white border-secondary shadow-none"
        value={filtroActual}
        onChange={(e) => dispatch(setFiltroFecha(e.target.value))}
      >
        <option value="all">Todo el tiempo</option>
        <option value="last-week">Última semana</option>
        <option value="last-month">Último mes</option>
      </select>
    </div>
  );
};

export default FilterByDate;
