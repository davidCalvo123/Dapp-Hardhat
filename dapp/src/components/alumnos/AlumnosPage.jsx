import AlumnosList from "./AlumnosList/index.jsx";
import SoyAlguno from "../../permisos/SoyAlguno.jsx";
import AutoMatriculaForm from "./AutomatriculaForm.jsx";

const AlumnosPage = () => (
    <section className="AppAlumnos">
        <h2>Alumnos</h2>
        <SoyAlguno profesor coordinador owner>
        <AlumnosList/>
        </SoyAlguno>
        <AutoMatriculaForm />
       

    </section>
);

export default AlumnosPage;
