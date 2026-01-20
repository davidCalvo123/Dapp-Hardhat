import { useAccount, useBalance, useReadContract} from 'wagmi'
import asignatura from "../../Asignatura.json";
import { formatUnits } from 'viem'

const MiCuenta = () => {
  const { address, isConnected } = useAccount()
  const account = useAccount()

  const { data: balance, isPending, isError } = useBalance({
    address: account?.address,
  })

  const { data: owner } = useReadContract({
    ...asignatura,
    functionName: 'owner',
    args: []
  })

  const { data: coordinador } = useReadContract({
    ...asignatura,
    functionName: 'coordinador',
    args: []
  })

  const { data: profesor } = useReadContract({
    ...asignatura,
    functionName: 'datosProfesor',
    args: [account?.address?.toLowerCase()]
  })

  const { data: alumno } = useReadContract({
    ...asignatura,
    functionName: 'datosAlumno',
    args: [account?.address?.toLowerCase()]
  })

  const isOwner = (owner && account.address && owner === account.address)
  const isCoordinador = (coordinador && account.address && coordinador.toLowerCase() === account.address.toLowerCase())
  const isProfesor = !!profesor
  const isAlumno = (alumno && alumno?.[0])


  return (
    <article className="AppMiCuenta">
      <h3>Mi Cuenta</h3>
      <ul>
        <li>
          Dirección:{' '}
          <span style={{ color: 'blue' }}>
            {isConnected ? address : 'No conectado'}
          </span>
        </li>
        <li>
          Balance:{' '}
          {isPending ? 'Cargando...' : `${formatUnits(balance.value, balance.decimals)} ${balance.symbol}`}
        </li>
      </ul>
      <h4>Roles</h4>
      <ul>
        <li>Owner: <span style={{ color: isOwner ? "green" : "gray" }}>{isOwner ? "Sí" : "No"}</span></li>
        <li>Coordinador: <span style={{ color: isCoordinador ? "green" : "gray" }}>{isCoordinador ? "Sí" : "No"}</span></li>
        <li>Profesor: <span style={{ color: isProfesor ? "green" : "gray" }}>{isProfesor ? "Sí" : "No"}</span></li>
        <li>Alumno: <span style={{ color: isAlumno ? "green" : "gray" }}>{isAlumno ? "Sí" : "No"}</span></li>
      </ul>
    </article>
  )
}

export default MiCuenta
