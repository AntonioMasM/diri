import type { Instante } from '../types/Instante';

type ListaInstantesProps = {
    instantes: Instante[];
    onBorrar: (id: string) => void;
};

function ListaInstantes({ instantes, onBorrar }: ListaInstantesProps) {
    return (
        <section>
            <h3>Instantes guardados</h3>
            {instantes.length === 0 ? (
                <p>Todavía no has guardado ningún instante.</p>
            ) : (
                <ol>
                    {instantes.map((instante) => (
                        <li key={instante.id}>
                            <time>{instante.fecha.toLocaleTimeString()}</time>
                            <button
                                type="button"
                                onClick={() => onBorrar(instante.id)}
                            >
                                Borrar
                            </button>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}

export default ListaInstantes;