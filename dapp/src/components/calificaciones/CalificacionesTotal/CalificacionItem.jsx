import { useState } from 'react';
import { useReadContract, useWatchContractEvent, useWriteContract } from 'wagmi';
import asignatura from "../../../Asignatura.json";

const CalificacionItem = ({ alumnoAddress, evaluacionIndex }) => {
  // --- ESTADOS LOCALES ---
  // Controla si mostramos el texto de la nota o el formulario de edición
  const [editando, setEditando] = useState(false);
  
  // Guarda el tipo de nota seleccionado en el <select> (1: NP, 2: Nota)
  const [tipo, setTipo] = useState("2"); 
  
  // Guarda el valor numérico que el profesor escribe en el <input>
  const [calificacion, setCalificacion] = useState("");

  // --- HOOKS DE LECTURA Y EVENTOS ---
  // Lee la nota actual del contrato para este alumno y esta evaluación
  const { data: nota, refetch } = useReadContract({
    ...asignatura,
    functionName: 'calificaciones',
    args: [alumnoAddress, evaluacionIndex]
  });

  // Prepara la función para enviar la nueva nota a la blockchain
  const { writeContract, isPending } = useWriteContract();

  // Escucha si alguien (tú u otro profesor) cambia una nota para actualizar la tabla
  useWatchContractEvent({
    ...asignatura,
    eventName: 'Calificacion',
    onLogs() {
      refetch();
    },
  });

  // --- LÓGICA DE ENVÍO ---
  const ejecutarCalificar = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario
    
    writeContract({
      ...asignatura,
      functionName: 'califica',
      // Enviamos los datos: la dirección y el ID vienen de las PROPS. 
      // El tipo y la nota vienen del ESTADO del formulario.
      args: [
        alumnoAddress, 
        evaluacionIndex, 
        Number(tipo), 
        Math.round(Number(calificacion) * 100) // Convertimos 7.50 en 750 para el contrato
      ],
    }, {
        onSuccess: () => setEditando(false) // Si la transacción tiene éxito, cerramos el formulario
    });
  };

  // --- RENDERIZADO (INTERFAZ) ---
  const renderNota = () => {
    if (!nota) return "---";
    if (nota[0] === 0) return "Pend."; // TipoNota 0
    if (nota[0] === 1) return "N.P.";  // TipoNota 1
    if (nota[0] === 2) return (Number(nota[1]) / 100).toFixed(2); // TipoNota 2 (dividido por 100)
    return "";
  };

  return (
    <td key={"p2-" + alumnoAddress + "-" + evaluacionIndex} style={{ border: '1px solid #eee', padding: '5px' }}>
      
      {/* CONDICIONAL: Si NO estamos editando, mostramos la nota y el botón del lápiz.
      */}
      {!editando ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '5px' }}>
          <span>{renderNota()}</span>
          <button 
            onClick={() => setEditando(true)} 
            style={{ fontSize: '10px', cursor: 'pointer' }}
          >
            ✏️
          </button>
        </div>
      ) : (
        /* CONDICIONAL: Si estamos editando, mostramos el formulario.
        */
        <form onSubmit={ejecutarCalificar} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          
          {/* Selector de tipo: permite elegir entre No Presentado o Nota numérica */}
          <select value={tipo} onChange={(e) => setTipo(e.target.value)} style={{ fontSize: '11px' }}>
            <option value="1">N.P.</option>
            <option value="2">Nota</option>
          </select>
          
          {/* Solo mostramos el input del número si el tipo seleccionado es "Nota" (2) */}
          {tipo === "2" && (
            <input 
              type="number" 
              step="0.01" 
              placeholder="0.00"
              value={calificacion}
              onChange={(e) => setCalificacion(e.target.value)}
              style={{ width: '50px', fontSize: '11px' }}
            />
          )}
          
          <div style={{ display: 'flex', gap: '2px' }}>
            {/* Botón OK: envía la transacción a MetaMask */}
            <button type="submit" disabled={isPending} style={{ fontSize: '10px', backgroundColor: '#d4edda' }}>
              {isPending ? '...' : 'OK'}
            </button>
            
            {/* Botón X: cancela la edición y vuelve a mostrar la nota actual */}
            <button type="button" onClick={() => setEditando(false)} style={{ fontSize: '10px', backgroundColor: '#f8d7da' }}>
              X
            </button>
          </div>
        </form>
      )}
    </td>
  );
};

export default CalificacionItem;