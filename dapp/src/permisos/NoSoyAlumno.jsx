
import {useAccount, useReadContract} from 'wagmi'

import asignatura from "../Asignatura.json";

const NoSoyAlumno = ({children}) => {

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

  console.log('>>> NoSoyAlumno', alumno?.[0], "-", !!alumno?.[0]);


  if (alumno?.[0]) { // nombre del alumno
    return null
  }
  return <>
    {children}
  </>

};

export default NoSoyAlumno;
