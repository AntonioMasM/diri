import { useEffect, useRef } from "react";

interface ModalNoEncontradoProps {
  mensaje: string | null;
  onCerrar: () => void;
}

export default function ModalNoEncontrado({
  mensaje,
  onCerrar,
}: ModalNoEncontradoProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const abierto = mensaje !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog === null) {
      return;
    }

    if (abierto && !dialog.open) {
      dialog.showModal();
    } else if (!abierto && dialog.open) {
      dialog.close();
    }
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-busqueda-titulo"
      onCancel={(event) => {
        event.preventDefault();
        onCerrar();
      }}
      onClose={onCerrar}
    >
      <h2 id="modal-busqueda-titulo">Resultado de la búsqueda</h2>

      <p>{mensaje}</p>

      <button type="button" onClick={onCerrar}>
        Cerrar
      </button>
    </dialog>
  );
}