
import {useAccount, useReadContract} from 'wagmi'

import asignatura from "../../Asignatura.json";

const SoyProfesor = ({children}) => {

    const account = useAccount();

    const {
        data: profesorAddr,
        error,
        isError,
        isPending,
        refetch
    } = useReadContract({
        ...asignatura,
        functionName: 'profesor'
    });

    if (profesorAddr?.toLowerCase() !== account?.address?.toLowerCase()) {
        return null;
    }
    return <>
        {children}
    </>

};

export default SoyProfesor;
