import Coordinador from "./Coordinador.jsx";
import Owner from "./Owner.jsx";
import CambiarCoordinador from "./CambiarCoordinador.jsx";
import SoloAbierta from "../../permisos/SoloAbierta.jsx";
import SoyOwner from "../../permisos/SoyOwner.jsx";   
import EstadoAsignatura from "./EstadoAsignatura.jsx";
import SoyCoordinador from "../../permisos/SoyCoordinador.jsx";
import CerrarAsignatura from "./CerrarAsignatura.jsx";


function HomePage() {
    return (
        <>
            <p>Página Home de la Asignatura Lite</p>

            <Owner />
            <Coordinador />
            <EstadoAsignatura />
            
            <SoloAbierta>
                <SoyCoordinador>
                    <CerrarAsignatura />
                </SoyCoordinador>
            </SoloAbierta>
            
            <SoloAbierta>
                <SoyOwner>  
                    <CambiarCoordinador />
                </SoyOwner>
            </SoloAbierta>
        </>
    );
}

export default HomePage;
