import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import asignatura from "../../Asignatura.json";

const CerrarAsignatura = () => {

  const { data: hash, writeContract, isPending, error } =
    useWriteContract();

  const { isLoading, isSuccess } =
    useWaitForTransactionReceipt({ hash });

  function cerrar() {
    writeContract({
      ...asignatura,
      functionName: "cerrar",
    });
  }

  return (
    <article>
      <h3>Cerrar asignatura</h3>

      <button type="button" onClick={cerrar} disabled={isPending}>
        {isPending ? "Cerrando..." : "Cerrar asignatura"}
      </button>

      <p>
        {isLoading && <span>Esperando confirmación…</span>}
        {isSuccess && <span>Asignatura cerrada.</span>}
        {error && <span>Error: {error.shortMessage || error.message}</span>}
      </p>
    </article>
  );
};

export default CerrarAsignatura;