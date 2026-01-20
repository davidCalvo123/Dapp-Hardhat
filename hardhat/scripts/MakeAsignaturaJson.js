
import fs from "node:fs";

// Direccion donde se ha desplegado el contrato
const address = JSON.parse(
    fs.readFileSync("./ignition/deployments/chain-31337/deployed_addresses.json", "utf-8")
)["AsignaturaModule#Asignatura"];

// ABI del contrato:
const abi = JSON.parse(
    fs.readFileSync("./artifacts/contracts/Asignatura.sol/Asignatura.json", "utf-8")
).abi;

const res = {abi, address};

await fs.writeFileSync('../dapp/src/Asignatura.json', JSON.stringify(res, null, 2));
