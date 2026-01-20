import {useAccount, useConnections, useConnect} from 'wagmi'

import App from './App.jsx';

const hardhatChainId = "0x7a69"; // 31337 - Chain ID del nodo Hardhat donde he desplegado el contrato

const State = () => {

    const connections = useConnections();
    const account = useAccount();
    const {connectors, connect, status, error, data} = useConnect();

    // Comprobar que hay algun conector.
    if (!connectors.length) {
        return (<main><h1>⚠️ Instale MetaMask.</h1></main>);
    }

    // Conectarse
    if (!connections.length) {
        return (
            <main>
                <h2>Conectarse</h2>
                {connectors.map((connector) => (
                    <button key={connector.uid}
                            onClick={() => connect({connector}, {onSuccess: () => console.log("Conectado")})}
                            type="button">
                        {connector.name}
                    </button>
                ))}
                <div>Status: {status}</div>
                <div>chainId: {data?.chainId}</div>
                <div>Error: {error?.message}</div>
            </main>
        );
    }

    if (Number(account.chainId) !== Number(hardhatChainId)) {
        return (<main><h1>⚠️ Conéctese al nodo Hardhat</h1></main>);
    }

    return <App/>;
};

export default State;
