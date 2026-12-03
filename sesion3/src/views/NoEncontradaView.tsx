import { Link } from "react-router";

export default function NoEncontradaView() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <Link to="/items">Volver a Items</Link>
    </section>
  );
}