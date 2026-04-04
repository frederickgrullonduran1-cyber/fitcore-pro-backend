import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <button
        type="button"
        className="navbar-brand"
        onClick={() => navigate("/home")}
      >
        <span className="navbar-brand-dot"></span>
        <h2>FitCore Pro</h2>
      </button>

      <nav className="nav-links">
        <NavLink
          to="/home"
          className={({ isActive }) => (isActive ? "nav-active-light" : "")}
        >
          Inicio
        </NavLink>

        <NavLink
          to="/routines"
          className={({ isActive }) => (isActive ? "nav-active-light" : "")}
        >
          Rutinas
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "nav-active-light" : "")}
        >
          Perfil
        </NavLink>
      </nav>

      <div className="navbar-actions">
        <button
          type="button"
          className="navbar-user-light"
          onClick={() => navigate("/profile")}
        >
          <img src={user?.avatar} alt={user?.name} />
          <div className="navbar-user-meta">
            <strong>{user?.name ?? "Usuario"}</strong>
            <span>{user?.email ?? "usuario@correo.com"}</span>
          </div>
        </button>

        <button type="button" className="logout-btn" onClick={handleLogout}>
          Salir
        </button>
      </div>
    </header>
  );
};

export default Navbar;