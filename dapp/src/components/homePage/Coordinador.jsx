
import {useReadContract, useWatchContractEvent} from 'wagmi'

import asignatura from "../../Asignatura.json";

const Coordinador = () => {

    

    const {
        data: coordinador,
        refetch
    } = useReadContract({
        ...asignatura,
        functionName: 'coordinador'
    });

    useWatchContractEvent({
            ...asignatura,
            eventName: 'CoordinadorAsignado',
            onLogs(logs) {
                refetch()
            },
        });


    return (
            <p>
                Coordinador address: {coordinador}
            </p>
    );
};

export default Coordinador;