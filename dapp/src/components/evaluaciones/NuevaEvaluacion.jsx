import { useState } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";

import asignatura from "../../Asignatura.json";

const NuevaEvaluacion = () => {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [porcentaje, setPorcentaje] = useState("");
  const [minimo, setMinimo] = useState("");

  const { data: hash, writeContract, isPending, error } =
    useWriteContract();

  const { isLoading, isSuccess } =
    useWaitForTransactionReceipt({ hash });

  function crear() {
    writeContract({
      ...asignatura,
      functionName: "creaEvaluacion",
      args: [
        nombre,
        Math.floor(new Date(fecha).getTime() / 1000), // timestamp
        Number(porcentaje),
        Number(minimo),
      ],
    });
  }

  return (
    <article className="AppNuevaEvaluacion">
      <h3>Nueva Evaluación</h3>

      <form>
        <p>
          Nombre:{" "}
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </p>

        <p>
          Fecha:{" "}
          <input
            type="datetime-local"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </p>

        <p>
          Porcentaje:{" "}
          <input
            type="number"
            value={porcentaje}
            onChange={(e) => setPorcentaje(e.target.value)}
          />
        </p>

        <p>
          Mínimo:{" "}
          <input
            type="number"
            value={minimo}
            onChange={(e) => setMinimo(e.target.value)}
          />
        </p>

        <button type="button" onClick={crear} disabled={isPending}>
          {isPending ? "Creando..." : "Crear evaluación"}
        </button>
      </form>

      <p>
        {isLoading && <span>Esperando confirmación…</span>}
        {isSuccess && <span>Evaluación creada.</span>}
        {error && <span>Error: {error.shortMessage || error.message}</span>}
      </p>
    </article>
  );
};

export default NuevaEvaluacion;