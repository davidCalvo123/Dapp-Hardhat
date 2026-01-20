import fs from "fs";

import {network} from "hardhat";

const {viem} = await network.connect();

// Cliente para usar los mÃ©todos pÃºblicos:
const publicClient = await viem.getPublicClient();

// Clientes wallet
const [
    ownerWalletClient,
    coordinadorWalletClient,
    profesor1WalletClient,
    profesor2WalletClient,
    alumno1WalletClient,
    alumno2WalletClient,
    alumno3WalletClient] = await viem.getWalletClients();

// Addresses:
const rootAddr = ownerWalletClient.account.address;
const coordinadorAddr = coordinadorWalletClient.account.address;
const profe1Addr = profesor1WalletClient.account.address;
const profe2Addr = profesor2WalletClient.account.address;
const alumno1Addr = alumno1WalletClient.account.address;
const alumno2Addr = alumno2WalletClient.account.address;
const alumno3Addr = alumno3WalletClient.account.address;


// Direccion donde se ha desplegado el contrato
const contractAddress = JSON.parse(
    fs.readFileSync("./ignition/deployments/chain-31337/deployed_addresses.json", "utf-8")
)["AsignaturaModule#Asignatura"];
// console.log("DirecciÃ³n del contrato:", contractAddress);

// ABI del contrato:
const contractAbi = JSON.parse(
    fs.readFileSync("./artifacts/contracts/Asignatura.sol/Asignatura.json", "utf-8")
).abi;
// console.log("ABI del contrato:", abi);

// Instancia del contrato desplegado:
const asignatura = await viem.getContractAt("Asignatura", contractAddress);

// Identificar al owner:
let owner = await asignatura.read.owner();
console.log("Cuenta del owner =", owner);

// Asignar el coordinador:
console.log("Asignar el coordinador:");
await asignatura.write.setCoordinador([coordinadorAddr]);
const coordinadorAccount = await asignatura.read.coordinador()
console.log("  Cuenta del coordinador =", coordinadorAccount);

// AÃ±adir profesores:
console.log("AÃ±adir profesores:");
console.log("  Cuenta del primer profesor =", profe1Addr);
console.log("  Cuenta del segundo profesor =", profe2Addr);

await asignatura.write.addProfesor([profe1Addr, "Santiago Pavón"]);
await asignatura.write.addProfesor([profe2Addr, "Joaquín Salvachua"]);
let spgAccount = await asignatura.read.profesores([0]);
let jsrAccount = await asignatura.read.profesores([1]);
console.log("  Profesor 1 =", await asignatura.read.datosProfesor([spgAccount]));
console.log("  Profesor 2 =", await asignatura.read.datosProfesor([jsrAccount]));

// Matricular a tres alumnos:
console.log("Matricular a tres alumnos:");
console.log("  Cuenta de Eva =", alumno1Addr);
console.log("  Cuenta de Pepe =", alumno2Addr);
console.log("  Cuenta de Luis =", alumno3Addr);
await asignatura.write.automatricula(["Eva Martínez", "11111111A", "em@dominio.es"], {account: alumno1Addr});
await asignatura.write.automatricula(["Jose Redondo", "22222222B", "jr@sitio.com"], {account: alumno2Addr});
await asignatura.write.automatricula(["Luis Martín", "33333333C", "lm@aqui.com"], {account: alumno3Addr});

console.log("Crear evaluaciones:");
await asignatura.write.creaEvaluacion(["Primera Práctica", Date.now() + 60 * 24 * 3600000, 20, 300], {account: coordinadorAccount});
await asignatura.write.creaEvaluacion(["Segundo Práctica", Date.now() + 120 * 24 * 3600000, 30, 400], {account: coordinadorAccount});
await asignatura.write.creaEvaluacion(["Examen Final", Date.now() + 140 * 24 * 3600000, 50, 400], {account: coordinadorAccount});
const el = await asignatura.read.evaluacionesLength();
console.log("  Creadas", el.toString(), "evaluaciones.");
for (let i = 0 ; i < el ;  i++) {
    const ev = await asignatura.read.evaluaciones([i]);
    console.log("    Evaluación ", i, "=", ev)
}

console.log("AÃ±adir calificaciones.");
await asignatura.write.califica([alumno1Addr, 0, 2, 650], {account: spgAccount});
await asignatura.write.califica([alumno1Addr, 1, 2, 750], {account: jsrAccount});

await asignatura.write.califica([alumno2Addr, 0, 1, 0], {account: spgAccount});
await asignatura.write.califica([alumno2Addr, 1, 2, 500], {account: jsrAccount});
await asignatura.write.califica([alumno2Addr, 2, 2, 500], {account: spgAccount});

await asignatura.write.califica([alumno3Addr, 2, 2, 800], {account: spgAccount});

for (const addr of [alumno1Addr, alumno2Addr, alumno3Addr]) {
    for (let i = 0 ; i < el ;  i++) {
        const c = await asignatura.read.calificaciones([addr, i]);
        console.log("    Calificación de", addr, "en", i, "=", c)
    }
}

console.log("FIN");