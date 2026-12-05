import type { Item } from "../models/Item";

interface DetalleItemProps {
  item: Item | null;
}

export default function DetalleItem({ item }: DetalleItemProps) {
  return (
    <fieldset>
      <legend>Item seleccionado</legend>

      {item === null ? (
        <p>Selecciona un item de la tabla o utiliza el buscador.</p>
      ) : (
        <dl>
          <dt>ID</dt>
          <dd>{item.id}</dd>

          <dt>Nombre</dt>
          <dd>{item.name}</dd>

          <dt>Precio</dt>
          <dd>{item.price.toFixed(2)} €</dd>
        </dl>
      )}
    </fieldset>
  );
}