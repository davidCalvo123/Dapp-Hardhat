
import EvaluacionesList from "./EvaluacionesList/index.jsx";
import NuevaEvaluacion from "./NuevaEvaluacion.jsx";
import SoloAbierta from "../../permisos/SoloAbierta.jsx";
import SoyCoordinador from "../../permisos/SoyCoordinador.jsx";

const EvaluacionesPage = () => (
    <section className="AppEvaluaciones">
        <h2>Evaluaciones</h2>

        <EvaluacionesList/>

        <SoloAbierta>
            <SoyCoordinador>
                <NuevaEvaluacion />
            </SoyCoordinador>
        </SoloAbierta>
    </section>
);

export default EvaluacionesPage;
