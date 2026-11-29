import {useEffect, useState} from 'react';

import ListaInstantes from './ListaInstantes';
import type { Instante } from '../types/Instante';

function Reloj() {
    const [hora, setHora] = useState(() => new Date());

    // Inicializamos el estado de instantes con los datos guardados en localStorage
    const [instantes, setInstantes] = useState<Instante[]>(() => {
        try {
            const guardados = localStorage.getItem('instants');

            if (guardados === null) {
                return [];
            }

            const datos: unknown = JSON.parse(guardados);

            if (!Array.isArray(datos)) {
                return [];
            }

            return datos.flatMap((dato: unknown, indice): Instante[] => {
                // Compatibilidad con las fechas guardadas anteriormente.
                if (typeof dato === 'string') {
                    const fecha = new Date(dato);

                    return Number.isNaN(fecha.getTime())
                        ? []
                        : [{ id: `antiguo-${indice}`, fecha }];
                }

                if (
                    typeof dato === 'object' &&
                    dato !== null &&
                    'id' in dato &&
                    typeof dato.id === 'string' &&
                    'fecha' in dato &&
                    typeof dato.fecha === 'string'
                ) {
                    const fecha = new Date(dato.fecha);

                    return Number.isNaN(fecha.getTime())
                        ? []
                        : [{ id: dato.id, fecha }];
                }

                return [];
            });
        } catch {
            return [];
        }
    });

    useEffect(() => {
        const intervalo = setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => clearInterval(intervalo);
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('instants', JSON.stringify(instantes));
        } catch(error) {
            console.error('Error al guardar los instantes en localStorage:', error);
        }
    }, [instantes]);
    
    function guardarInstante() {
        const instante: Instante = {
            id: crypto.randomUUID(),
            fecha: new Date(),
        };

        setInstantes((anteriores) => [...anteriores, instante]);
    }

    function borrarInstante(idABorrar: string) {
        setInstantes((anteriores) =>
            anteriores.filter((instante) => instante.id !== idABorrar)
        );
    }
    
    return (
        <section>
            <h2>Reloj</h2>
            <p>
                <time>{hora.toLocaleTimeString()}</time>
            </p>
            <button onClick={guardarInstante}>
                Guardar instante
            </button>
            <ListaInstantes instantes={instantes} onBorrar={borrarInstante} />
        </section>
    );
}

export default Reloj;