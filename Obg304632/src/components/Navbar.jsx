import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../features/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Limpiamos el estado global y el localStorage
    dispatch(logout());
    // 2. Mandamos al usuario al Login
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">MovieList</span>
      <button className="btn btn-outline-light" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
