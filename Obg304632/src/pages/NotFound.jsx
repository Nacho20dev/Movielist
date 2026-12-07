import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center text-center p-4">
      <div className="card error-card p-5">
        {" "}
        <h1 className="display-1 fw-bold app-title mb-3">404</h1>
        <h2 className="text-white mb-4">¡Página No Encontrada!</h2>
        <p className="text-muted mb-4 small">
          Lo sentimos, la URL a la que intentaste acceder no existe o no está
          disponible.
        </p>
        <Link to="/" className="btn btn-neon mt-3">
          Volver al Inicio (Login)
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
