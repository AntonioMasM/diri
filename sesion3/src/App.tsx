import { Navigate, Route, Routes } from "react-router";

import Menu from "./components/Menu";
import AyudaView from "./views/AyudaView";
import NoEncontradaView from "./views/NoEncontradaView";
import ItemsView from "./views/ItemsView";
import PreguntasFrecuentesView from "./views/PreguntasFrecuentesView";
import ReferenciaView from "./views/ReferenciaView";

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Navigate to="/items" />} />
        <Route path="/items/:id?" element={<ItemsView />} />{" "}
        <Route path="/ayuda" element={<AyudaView />}>
          <Route
            path="preguntas-frecuentes"
            element={<PreguntasFrecuentesView />}
          />
          <Route path="referencia" element={<ReferenciaView />} />
        </Route>
        <Route path="*" element={<NoEncontradaView />} />
      </Routes>
    </>
  );
}
