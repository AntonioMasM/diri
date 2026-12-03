import { NavLink, Outlet } from "react-router";

export default function AyudaView() {
  return (
    <section>
      <h1>Ayuda</h1>

      <nav aria-label="Secciones de ayuda">
        <NavLink to="/ayuda/preguntas-frecuentes">
          Preguntas más frecuentes
        </NavLink>

        {" | "}

        <NavLink to="/ayuda/referencia">
          Referencia
        </NavLink>
      </nav>

      <Outlet />
    </section>
  );
}