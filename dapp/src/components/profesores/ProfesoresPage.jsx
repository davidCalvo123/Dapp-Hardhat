import ProfesoresList from "./ProfesoresList";
import AddProfesor from "./AddProfesor";
import SoloAbierta from "../../permisos/SoloAbierta.jsx";
import SoyOwner from "../../permisos/SoyOwner.jsx";   

const ProfesoresPage = () => (
  <section className="AppProfesores">
    <h2>Profesores</h2>

    <ProfesoresList />
    <SoloAbierta>
        <SoyOwner>  
            <AddProfesor/>
        </SoyOwner>
    </SoloAbierta>
    
  </section>
);

export default ProfesoresPage;