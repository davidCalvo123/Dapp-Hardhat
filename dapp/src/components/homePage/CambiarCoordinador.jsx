import { useState } from "react";

import {
  useWriteContract,
  useWaitForTransactionReceipt
} from "wagmi";

import asignatura from "../../Asignatura.json";


const CambiarCoordinador = () => {

    const {data: hash, error, isPending, writeContract} = useWriteContract();

    const {isLoading, isSuccess} =
      useWaitForTransactionReceipt({
          hash,
      });

    async function guardar() {
        writeContract({
            ...asignatura,
            functionName: 'setCoordinador',
            args: [coordinadorAddr],
        })
    }

    // Conservar los valores metidos en el formulario
    let [coordinadorAddr, setCoordinadorAddr] = useState("");



    return (<article className="AppMisDatos">
            <h3>Cambiar Coordinador</h3>

            <form>
                <p>
                    Dirección del Coordinador:  &nbsp;
                    <input type="text" name="coordinador" value={coordinadorAddr} placeholder="Dirección del coordinador"
                        onChange={ev => setCoordinadorAddr(ev.target.value)}/>
                </p>
                
                <button key="submit" className="pure-button" type="button"
                        onClick={async ev => {
                            ev.preventDefault();
                            guardar();

                        }}>
                    {isPending ? 'Esperando...' : 'Cambiar Coordinador'}
                </button>
                <p>
                    Última petición = &nbsp;
                    {isLoading && <span>Esperando ...</span>}
                    {isSuccess && <span>Coordinador cambiado.</span>}
                    {error && <span>Error: {error?.shortMessage || error.message}</span>}
                </p>
            </form>
    </article>);
};

export default CambiarCoordinador;