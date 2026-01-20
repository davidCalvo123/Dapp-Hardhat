import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("AsignaturaModule", (m) => {
  const asignatura = m.contract("Asignatura", ["BCDA", "2025"]);
  return { asignatura };
});
