import {useReadContracts, useReadContract, useWatchContractEvent, useAccount} from 'wagmi'
import asignatura from "../../Asignatura.json";

const MisNotas = () =>
    <section className="AppMisNotas">
        <h3>Mis Notas</h3>
        <table>
            <MisNotasHead/>
            <MisNotasBody/>
            {/* Añadimos el pie de tabla para la nota final */}
            <MisNotasFoot/>
        </table>
    </section>;

const MisNotasHead = () =>
    <thead>
    <tr>
        <th>Evaluación</th>
        <th>Nota</th>
    </tr>
    </thead>;

// Nuevo componente para mostrar la nota final
const MisNotasFoot = () => {
  const account = useAccount();

  const { data: notaFinal, refetch } = useReadContract({
    ...asignatura,
    functionName: 'miNotaFinal',
    account: account.address,
  });

  // Refrescamos la nota final cuando se emite una calificación
  useWatchContractEvent({
    ...asignatura,
    eventName: 'Calificacion',
    onLogs() {
      refetch();
    },
  });

  const tipo = notaFinal?.[0];
  const valor = notaFinal?.[1];

  return (
    <tfoot>
      <tr style={{ fontWeight: 'bold', borderTop: '2px solid #ccc' }}>
        <td>NOTA FINAL</td>
        <td>
          {tipo === 0 ? "Pendiente" : ""}
          {tipo === 1 ? "N.P." : ""}
          {tipo === 2 ? (Number(valor) / 100).toFixed(2) : ""}
        </td>
      </tr>
    </tfoot>
  );
};

const MisNotasBody = () => {
  const account = useAccount();

  const {
    data: evaluacionesLength,
    refetch
  } = useReadContract({
    ...asignatura,
    functionName: 'evaluacionesLength'
  });

  useWatchContractEvent({
    ...asignatura,
    eventName: 'EvaluacionCreada',
    onLogs() {
      refetch()
    },
  });

  const items = [];
  for (let ei = 0; ei < (evaluacionesLength || 0); ei++) {
    items.push(<MisNotasItem key={'MNI-'+ei}
                                 alumnoAddress={account?.address}
                                 evaluacionIndex={ei} />);
  }

  return <tbody>{items}</tbody>;
};


const MisNotasItem = ({evaluacionIndex}) => {
  const account = useAccount();

  const {
    data,
    refetch
  } = useReadContracts({
    contracts: [
      {...asignatura, functionName: 'evaluaciones', args: [evaluacionIndex]},
      {...asignatura, account: account.address, functionName: 'miNota', args: [evaluacionIndex]}
    ]
  });

  useWatchContractEvent({
    ...asignatura,
    eventName: 'Calificacion',
    onLogs() {
      refetch()
    },
  });

  const evaluacion = data?.[0].result;
  const nota = data?.[1].result;

  return <tr>
    <td>{evaluacion?.[0]}</td>
    <td>
      {nota?.[0] === 0 ? "" : ""}
      {nota?.[0] === 1 ? "N.P." : ""}
      {nota?.[0] === 2 ? (Number(nota?.[1]) / 100).toFixed(2) : ""}
    </td>
  </tr>
};

export default MisNotas;