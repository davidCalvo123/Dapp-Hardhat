
import {useAccount, useReadContract} from 'wagmi'

import asignatura from "../Asignatura.json";

const SoyAlumno = ({children}) => {

    const account = useAccount();

    const {
        data: alumno,
        error,
        isError,
        isPending,
        refetch
    } = useReadContract({
        ...asignatura,
        functionName: 'datosAlumno',
        args: [account.address?.toLowerCase()]
    });

    if (!alumno?.[0]) { // nombre del alumno
        return null
    }
    return <>
        {children}
    </>

};

export default SoyAlumno;
