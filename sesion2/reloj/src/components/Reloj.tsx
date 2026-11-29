import {useEffect, useState} from 'react';

import ListaInstantes from './ListaInstantes';

function Reloj() {
    const [hora, setHora] = useState(() => new Date());

    // Inicializamos el estado de instantes con los datos guardados en localStorage
    const [instantes, setInstantes] = useState<Date[]>(() => {
        try {
            const instantesGuardados = localStorage.getItem('instants');
            if (instantesGuardados === null) {
                return [];
            }

            const datos: unknown = JSON.parse(instantesGuardados);
            if (!Array.isArray(datos)) {
                return [];
            }

            // JSON los guarda como strings, así que las fechas las convertimos otra vez a objetos Date y filtramos los que no sean fechas válidas
            return datos.filter((fecha): fecha is string => typeof fecha === 'string').map(
                (fecha) => new Date(fecha)).filter((fecha) => !Number.isNaN(fecha.getTime()));
            
        }
        catch {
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
        const instante = new Date();
        setInstantes((anteriores) => [...anteriores, instante]);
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
            <ListaInstantes instantes={instantes} />
        </section>
    );
}

export default Reloj;