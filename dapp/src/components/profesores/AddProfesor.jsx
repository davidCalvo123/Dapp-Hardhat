import { useState } from "react";
import {
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import asignatura from "../../Asignatura.json";

const AddProfesor = () => {
  const [addr, setAddr] = useState("");
  const [nombre, setNombre] = useState("");

  const { data: hash, writeContract, isPending, error } =
    useWriteContract();

  const { isLoading, isSuccess } =
    useWaitForTransactionReceipt({ hash });

  function crearProfesor() {
    writeContract({
      ...asignatura,
      functionName: "addProfesor",
      args: [addr, nombre],
    });
  }

  return (
    <article>
      <h3>Añadir profesor</h3>

      <form>
        <p>
          Dirección:
          <input
            type="text"
            value={addr}
            onChange={(e) => setAddr(e.target.value)}
          />
        </p>

        <p>
          Nombre:
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </p>

        <button type="button" onClick={crearProfesor} disabled={isPending}>
          {isPending ? "Creando..." : "Añadir profesor"}
        </button>
      </form>

      <p>
        {isLoading && <span>Esperando confirmación…</span>}
        {isSuccess && <span>Profesor añadido.</span>}
        {error && <span>Error: {error.shortMessage || error.message}</span>}
      </p>
    </article>
  );
};

export default AddProfesor;