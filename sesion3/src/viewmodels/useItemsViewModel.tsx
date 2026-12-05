import { getItems, getItem } from "../models/itemsModel";

import { useState } from "react";

import type { Item } from "../models/Item";

export default function useItemsViewModel(id?: string) {
  const [textoBusqueda, setTextoBusqueda] = useState<string>("");
  const [itemSeleccionado, setItemSeleccionado] = useState<Item | null>(null);
  const [mensajeModal, setMensajeModal] = useState<string | null>(null);
  const [textoFiltro, setTextoFiltro] = useState("");

  const item = id !== undefined ? getItem(id) : null;

  const itemsBase: Item[] =
    id === undefined ? getItems() : item !== null ? [item] : [];

  const filtro = textoFiltro.trim().toLowerCase();

  const itemsVisibles = itemsBase.filter((item) =>
    item.name.toLowerCase().includes(filtro),
  );
  const mensajeError =
    id !== undefined && item === null ? "No se ha encontrado el item" : null;

  function seleccionarItem(idItem: string) {
    setItemSeleccionado(getItem(idItem));
  }

  function buscarItem() {
    const idBuscado = textoBusqueda.trim();
    if (idBuscado === "") {
      setMensajeModal("El campo de búsqueda está vacío");
    }

    const encontrado: Item | null = getItem(idBuscado);
    if (encontrado !== null) {
      setItemSeleccionado(encontrado);
      setMensajeModal(null);
    } else {
      setItemSeleccionado(null);
      setMensajeModal(`No se ha encontrado el item con ID ${idBuscado}`);
    }
  }

  function cerrarModal() {
    setMensajeModal(null);
  }
  return {
    itemsVisibles,
    mensajeError,
    textoBusqueda,
    setTextoBusqueda,
    itemSeleccionado,
    seleccionarItem,
    buscarItem,
    mensajeModal,
    cerrarModal,
    textoFiltro,
    setTextoFiltro,
  };
}
