import { useState } from "react";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import asignatura from "../../Asignatura.json";

const AutoMatriculaForm = () => {
  const account = useAccount();

  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");

  // 1) Solo mostrar si la asignatura está abierta
  const { data: cerrada } = useReadContract({
    ...asignatura,
    functionName: "cerrada",
    args: [],
  });

  // 2) (Opcional UX) ocultar si ya es alumno
    const { data: alumno } = useReadContract({
    ...asignatura,
    functionName: "datosAlumno",
    args: [account?.address?.toLowerCase()],
  }); 

  const { writeContract, isPending, error } = useWriteContract();

  const isAbierta = (cerrada === false);
  const isAlumno = alumno && alumno?.[0]; // nombre

  if (!account?.address) return null;
  if (!isAbierta) return null;
  if (isAlumno) return null;

  const onSubmit = (e) => {
    e.preventDefault();

    writeContract({
      ...asignatura,
      functionName: "automatricula",
      args: [nombre, dni, email],
    });
  };

  return (
    <article className="AppAutoMatricula">
      <h3>Automatrícula</h3>

      <p>
        Dirección que se matricula:{" "}
        <span style={{ color: "blue" }}>{account.address}</span>
      </p>

      <form onSubmit={onSubmit}>
        <div>
          <label>Nombre</label><br />
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre y apellidos"
          />
        </div>

        <div>
          <label>DNI</label><br />
          <input
            type="text"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            placeholder="12345678X"
          />
        </div>

        <div>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
          />
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? "Enviando..." : "Matricularme"}
        </button>

        {error ? (
          <p style={{ color: "red" }}>
            Error: {error.shortMessage || error.message}
          </p>
        ) : null}
      </form>
    </article>
  );
};

export default AutoMatriculaForm;
