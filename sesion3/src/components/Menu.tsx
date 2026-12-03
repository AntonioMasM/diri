import { NavLink, useMatch, useNavigate } from "react-router";
import "./Menu.css";

export default function Menu() {
  const navigate = useNavigate();
  const ayudaActiva = useMatch("/ayuda/*") !== null;

  return (
    <nav className="menu" aria-label="Navegación principal">
      <NavLink
        to="/items"
        className={({ isActive }) =>
          isActive ? "menu__opcion menu__opcion--activa" : "menu__opcion"
        }
      >
        Items
      </NavLink>

      <button
        type="button"
        className={
          ayudaActiva ? "menu__opcion menu__opcion--activa" : "menu__opcion"
        }
        aria-current={ayudaActiva ? "page" : undefined}
        onClick={() => navigate("/ayuda")}
      >
        Ayuda
      </button>
    </nav>
  );
}
