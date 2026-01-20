import { useReadContract, useWatchContractEvent } from "wagmi";
import asignatura from "../../Asignatura.json";

const EstadoAsignatura = () => {

  const { data: cerrada, refetch } = useReadContract({
    ...asignatura,
    functionName: "cerrada",
  });

  useWatchContractEvent({
    ...asignatura,
    eventName: "AsignaturaCerrada",
    onLogs() {
      refetch();
    },
  });

  return (
    <p>
      Estado de la asignatura:&nbsp;
      <strong>{cerrada ? "CERRADA" : "ABIERTA"}</strong>
    </p>
  );
};

export default EstadoAsignatura;