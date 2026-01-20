import ProfesoresHead from "./ProfesoresHead";
import ProfesoresBody from "./ProfesoresBody";
import ProfesorRow from "./ProfesoresRow";

const ProfesoresList = () => (
  <section>
    <h3>Todos los profesores</h3>

    <table>
      <ProfesoresHead />
      <ProfesoresBody />
    </table>
  </section>
);

export default ProfesoresList;