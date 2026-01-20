import { useReadContract } from "wagmi";
import asignatura from "../../../Asignatura.json";

const ProfesorRow = ({ index }) => {

  const { data: addr } = useReadContract({
    ...asignatura,
    functionName: "profesores",
    args: [index],
  });

  const { data: datos } = useReadContract({
    ...asignatura,
    functionName: "datosProfesor",
    args: [addr],
    enabled: !!addr,
  });

  return (
    <tr>
      <td>{index}</td>
      <td>{addr}</td>
      <td>{datos}</td>
    </tr>
  );
};

export default ProfesorRow;