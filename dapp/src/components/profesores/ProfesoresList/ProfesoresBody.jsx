import { useReadContract, useWatchContractEvent } from "wagmi";
import asignatura from "../../../Asignatura.json";
import ProfesoresRow from "./ProfesoresRow";

const ProfesoresBody = () => {

  const { data: length, refetch } = useReadContract({
    ...asignatura,
    functionName: "profesoresLength",
  });

  useWatchContractEvent({
    ...asignatura,
    eventName: "ProfesorCreado",
    onLogs() {
      refetch();
    },
  });

  let rows = [];
  for (let i = 0; i < Number(length || 0); i++) {
    rows.push(<ProfesoresRow key={i} index={i} />);
  }

  return <tbody>{rows}</tbody>;
};

export default ProfesoresBody;