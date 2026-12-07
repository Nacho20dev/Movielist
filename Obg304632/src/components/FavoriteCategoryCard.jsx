import React from "react";
import { useSelector } from "react-redux";
import { Star } from "lucide-react";
import { selectFavoriteCategory } from "../features/moviesSlice";

const FavoriteCategoryCard = () => {
  // Llamamos al selector que está dentro del MoviesSlice
  const favorita = useSelector(selectFavoriteCategory);

  return (
    <div className="dashboard-action-card h-100 d-flex flex-column align-items-center justify-content-center p-4">
      <Star color="#E50914" size={32} fill="#E50914" className="mb-2" />
      <h6 className="text-muted small text-uppercase">Género Predominante</h6>
      <div className="h4 m-0 text-white fw-bold">
        {favorita.emoji} {favorita.nombre}
      </div>
    </div>
  );
};

export default FavoriteCategoryCard;
