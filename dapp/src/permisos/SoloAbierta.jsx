import {useAccount, useReadContract, useWatchContractEvent} from 'wagmi'

import asignatura from "../Asignatura.json";

const SoloAbierta = ({children}) => {

  const account = useAccount();

  const {
    data: cerrada,
    error,
    isError,
    isPending,
    refetch
  } = useReadContract({
    ...asignatura,
    functionName: 'cerrada'
  });

  useWatchContractEvent({
    ...asignatura,
    eventName: 'AsignaturaCerrada',
    onLogs(logs) {
      refetch()
    },
  });

  if (cerrada === false) {
    return <>
      {children}
    </>
  }

  return null;
};

export default SoloAbierta;
