import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const autenticado = localStorage.getItem("apiKey") !== null;

  if (!autenticado) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
