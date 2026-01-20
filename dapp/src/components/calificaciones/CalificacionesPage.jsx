import CalificacionesTotal from "./CalificacionesTotal/index.jsx";
import Calificar from "./Calificar.jsx";
import SoyAlguno from "../../permisos/SoyAlguno.jsx";
import NotasFinalesList from "./NotasFinalesList.jsx";
import MisNotas from "./MisNotas.jsx";



const CalificacionesPage = () => {

    return (
        <section className="AppCalificaciones">
            <h2>Calificaciones</h2>
        <SoyAlguno profesor coordinador>
          <CalificacionesTotal/>
        </SoyAlguno>
        <SoyAlguno coordinador>
          <NotasFinalesList/>
        </SoyAlguno>
        <Calificar/>
        <SoyAlguno alumno>
        <MisNotas/>
        </SoyAlguno>

        </section>
    );
};

export default CalificacionesPage;
