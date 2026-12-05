import { useParams } from "react-router";
import useItemsViewModel from "../viewmodels/useItemsViewModel";
import DetalleItem from "../components/DetalleItem";
import ModalNoEncontrado from "../components/ModalNoEncontrado";

export default function ItemsView() {
  const { id } = useParams();

  const {
    itemsVisibles,
    mensajeError,
    textoBusqueda,
    setTextoBusqueda,
    itemSeleccionado,
    seleccionarItem,
    buscarItem,
    mensajeModal,
    cerrarModal,
  } = useItemsViewModel(id);

  return (
    <section className="items-page">
      <h1>Items</h1>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          buscarItem();
        }}
      >
        <label htmlFor="busqueda-item">Buscar por ID: </label>

        <input
          id="busqueda-item"
          type="text"
          placeholder="Ejemplo: p2"
          value={textoBusqueda}
          onChange={(event) => setTextoBusqueda(event.target.value)}
        />

        <button type="submit">Buscar</button>
      </form>

      {mensajeError !== null ? (
        <p role="status">{mensajeError}</p>
      ) : (
        <table>
          <caption>
            {id === undefined
              ? "Listado de todos los items"
              : `Item con ID ${id}`}
          </caption>

          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Nombre</th>
              <th scope="col">Precio</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {itemsVisibles.map((item) => (
              <tr
                key={item.id}
                className={
                  itemSeleccionado?.id === item.id
                    ? "fila-seleccionada"
                    : undefined
                }
              >
                {" "}
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.price.toFixed(2)} €</td>
                <td>
                  <button
                    type="button"
                    onClick={() => seleccionarItem(item.id)}
                  >
                    Seleccionar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <DetalleItem item={itemSeleccionado} />

      <ModalNoEncontrado mensaje={mensajeModal} onCerrar={cerrarModal} />
    </section>
  );
}
