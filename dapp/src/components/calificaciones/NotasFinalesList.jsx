import { useReadContract } from "wagmi";
import asignatura from "../../Asignatura.json";

const tipoNotaToText = (tipo) => {
  // tipo viene como bigint/number (0,1,2)
  const t = Number(tipo);
  if (t === 0) return "Empty";
  if (t === 1) return "NP";
  if (t === 2) return "Normal";
  return "Desconocido";
};

const formatCalificacion = (tipo, calificacion) => {
  const t = Number(tipo);
  if (t !== 2) return "-";
  // si en tu contrato va *100, ajusta aquí (ej. /100)
  return (Number(calificacion) / 100).toFixed(2);
};

const NotasFinalesList = () => {
  const { data: n } = useReadContract({
    ...asignatura,
    functionName: "matriculasLength",
    args: [],
  });

  const total = n ? Number(n) : 0;

  return (
    <article className="AppNotasFinales">
      <h3>Notas finales</h3>

      {total === 0 ? (
        <p>No hay alumnos matriculados.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Alumno</th>
              <th>Tipo</th>
              <th>Nota</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: total }).map((_, i) => (
              <NotaFinalRow key={i} idx={i} />
            ))}
          </tbody>
        </table>
      )}
    </article>
  );
};

const NotaFinalRow = ({ idx }) => {
  const { data: addr } = useReadContract({
    ...asignatura,
    functionName: "matriculas", 
    args: [idx],
  });

  const { data: nf } = useReadContract({
    ...asignatura,
    functionName: "notaFinal",
    args: [addr],
  });

  // nf será algo como [tipo, calificacion]
  const tipo = nf?.[0];
  const cal = nf?.[1];

  return (
    <tr>
      <td><code>{addr}</code></td>
      <td>{tipo !== undefined ? tipoNotaToText(tipo) : ""}</td>
      <td>{(tipo !== undefined && cal !== undefined) ? formatCalificacion(tipo, cal) : ""}</td>
    </tr>
  );
};

export default NotasFinalesList;
