import React from "react";
import { useSelector } from "react-redux";
import { Smile, Frown, Minus } from "lucide-react";

const UserMoodCard = () => {
  const peliculas = useSelector((state) => state.movies?.peliculas || []);

  const calcularHumor = () => {
    if (peliculas.length === 0)
      return { icon: <Minus color="#b3b3b3" />, msg: "Sin datos" };
    const comedias = peliculas.filter(
      (p) => Number(p.idCategoria) === 2,
    ).length;
    const dramas = peliculas.filter((p) => Number(p.idCategoria) === 3).length;

    if (comedias > dramas)
      return {
        icon: <Smile color="#E50914" size={32} />,
        msg: "¡Mood Divertido!",
      };
    if (dramas > comedias)
      return {
        icon: <Frown color="#E50914" size={32} />,
        msg: "Mood Melancólico",
      };
    return {
      icon: <Minus color="#E50914" size={32} />,
      msg: "Mood Equilibrado",
    };
  };

  const humor = calcularHumor();

  return (
    <div className="dashboard-action-card h-100 d-flex flex-column align-items-center justify-content-center p-4">
      <div className="mb-2">{humor.icon}</div>
      <h6 className="text-muted small text-uppercase">Tu Estado de Ánimo</h6>
      <div className="h5 m-0 text-white fw-bold">{humor.msg}</div>
    </div>
  );
};

export default UserMoodCard;
