import assert from "node:assert/strict";
import {describe, it, before} from "node:test";

import {network} from "hardhat";

describe("Asignatura", async function () {
    const {viem} = await network.connect();

    // Cliente para usar los métodos públicos:
    const publicClient = await viem.getPublicClient();

    // Clientes wallet con las direcciones proporcionada por la red simulada por hardhat
    const [
        profesorWalletClient,
        alumno1WalletClient,
        alumno2WalletClient,
        alumno3WalletClient,
        alumno4WalletClient,
        alumno5WalletClient,
        desconocidoWalletClient] = await viem.getWalletClients();

    // Datos de los usuarios:

    const profesor = profesorWalletClient.account.address;

    const desconocido = desconocidoWalletClient.account.address;

    // Todos los alumnos
    const alumnos = [
        {addr: alumno1WalletClient.account.address, nombre: "Pepe", email: "pepe@upm.es"},
        {addr: alumno2WalletClient.account.address, nombre: "Sara", email: "sara@upm.es"},
        {addr: alumno3WalletClient.account.address, nombre: "Luis", email: "luis@upm.es"},
        {addr: alumno4WalletClient.account.address, nombre: "Lucia", email: "lucia@upm.es",},
        {addr: alumno5WalletClient.account.address, nombre: "Jaime", email: "jaime@upm.es"},
    ];

    // Evaluaciones
    const evaluaciones = [
        {nombre: "Parcial 1", fecha: Date.now() + 60 * 24 * 3600000, porcentaje: 30},
        {nombre: "Parcial 2", fecha: Date.now() + 120 * 24 * 3600000, porcentaje: 30},
        {nombre: "Practica 1", fecha: Date.now() + 50 * 24 * 3600000, porcentaje: 20},
        {nombre: "Practica 1", fecha: Date.now() + 110 * 24 * 3600000, porcentaje: 20}
    ];

    // Notas de todos los alumnos en todas las evaluaciones.
    // Primer subarray: uno para cada alumno.
    // Segundo subsubarray: uno para cada evaluacion.
    const calificaciones = [
        [[1, 0], [2, 400], [2, 750], [2, 900]],    // Notas del primer alumno Pepe
        [[2, 500], [2, 600], [2, 750], [2, 800]],  // Notas del segundo alumno Sara
        [[0, 0], [0, 0], [0, 0], [0, 0]],          // Notas del tercer alumno Luis
        [[2, 950], [2, 800], [1, 0], [1, 0]],      // Notas del cuarto alumno Lucia
        [[1, 0], [1, 0], [1, 0], [1, 0]]           // Notas del quito alumno Jaime
    ];

    const asignatura = await viem.deployContract("Asignatura", ["BCDA", "2025"]);

    // Direccion y ABI del contrato desplegado:
    const {address: contractAddress, abi: contractAbi} = asignatura;


    it("El nombre y curso deben ser BCDA y 2025", async () => {
        const nombre = await asignatura.read.nombre();
        assert.equal(nombre, "BCDA", "El nombre debe ser BCDA.");

        const curso = await asignatura.read.curso();
        assert.equal(curso, "2025", "El curso debe ser 2023.");
    });

    it("El profesor debe ser la primera cuenta.", async () => {
        const addr = await asignatura.read.profesor();
        assert.equal(addr.toLowerCase(), profesor.toLowerCase(), "El profesor debe ser la primera cuenta.");
    });

    it("No puede enviarse dinero al contrato.", async () => {
        try {
            await profesorWalletClient.sendTransaction({
                to: contractAddress,
                value: 1n,
            });
        } catch (error) {
            return;
        }
        assert.fail("El contrato no debe aceptar envios de dinero.");
    });


    it("Automatricularse.", async () => {

        const zero = await asignatura.read.matriculasLength();
        assert.equal(zero, 0n, "No debe haber alumnos al principio.");

        for (const alumno of alumnos) {
            await asignatura.write.automatricula([alumno.nombre, alumno.email], {
                account: alumno.addr
            });
        }

        const ml = await asignatura.read.matriculasLength();
        assert.equal(ml, BigInt(alumnos.length), "No se han añadido todos los alumnos.");

        for (const alumno of alumnos) {
            let a = await asignatura.read.datosAlumno([alumno.addr]);

            assert.equal(a[0], alumno.nombre, "El nombre de un alumno no se ha guardado bien.");
            assert.equal(a[1], alumno.email, "El email de un alumno no se ha guardado bien.");
        }

        // No se puede matricular un alumno dos veces.
        try {
            const alumno = alumnos[1];
            await asignatura.write.automatricula([alumno.nombre, alumno.email], {
                account: alumno.addr
            });
        } catch {
            return;
        }
        assert.fail("No se puede matricular un alumno dos veces.")
    });


    it("No puede dejarse el nombre vacio al automatricularse.", async () => {
        try {
            await asignatura.write.automatricula(["", "1111", "email"], {account: desconocido});
        } catch {
            return;
        }
        assert.fail("No puede dejarse el nombre vacio al automatricularse.");
    });


    it("Puedo obtener mis datos con quienSoy.", async () => {

        const sara = alumnos[1];
        let alumno = await asignatura.read.quienSoy({account: sara.addr});

        assert.equal(alumno[0], sara.nombre, "No puedo acceder a mi nombre.");
        assert.equal(alumno[1], sara.email, "No puedo acceder a mi email.");
    });

    it("Solo un alumno matriculado puede consultar quienSoy.", async () => {

        try {
            await asignatura.read.quienSoy({account: desconocido});
        } catch {
            return;
        }
        assert.fail("Solo un alumno matriculado puede consultar quienSoy.");
    });

    it("Las evaluaciones se crean correctamente.", async () => {

        const zero = await asignatura.read.evaluacionesLength();
        assert.equal(zero, 0n, "No debe haber evaluaciones al principio.");

        for (const evaluacion of evaluaciones) {
            await asignatura.write.creaEvaluacion([evaluacion.nombre, evaluacion.fecha, evaluacion.porcentaje], {
                account: profesor
            });
        }

        const el = await asignatura.read.evaluacionesLength();
        assert.equal(el, BigInt(evaluaciones.length), "No se han añadido todas las evaluaciones.");

        for (let i = 0; i < evaluaciones.length; i++) {
            let e = await asignatura.read.evaluaciones([i]);

            assert.equal(e[0], evaluaciones[i].nombre, "El nombre de una evaluacion alumno no se ha guardado bien.");
            assert.equal(e[1], BigInt(evaluaciones[i].fecha), "La fecha de una evaluacion no se ha guardado bien.");
            assert.equal(e[2], BigInt(evaluaciones[i].porcentaje), "El porcentaje de una evaluacion no se ha guardado bien.");
        }
    });


    it("Solo el profesor puede crear una evaluacion.", async () => {
        try {
            await asignatura.write.creaEvaluacion(["nombre", 2000, 5], {account: desconocido});
        } catch {
            return;
        }
        assert.fail("Solo el coordinador puede crear una evaluacion.");
    });

    it("Las calificaciones se crean correctamente.", async () => {

        for (let ai = 0; ai < calificaciones.length; ai++) {
            let alumnoAddr = alumnos[ai].addr;
            for (let ei = 0; ei < evaluaciones.length; ei++) {
                await asignatura.write.califica([alumnoAddr, ei, calificaciones[ai][ei][0], calificaciones[ai][ei][1]], {
                    account: profesor
                });
            }
        }
        /*
                      for (let ai = 0; ai < calificaciones.length; ai++) {
                          let alumnoAddr = alumnos[ai].addr;
                          for (let ei = 0; ei < evaluaciones.length; ei++) {
                              let c = await asignatura.read.calificaciones([alumnoAddr, ei]);
                              assert.equal(c[0], calificaciones[ai][ei][0], "El tipo de una calificacion no se ha guardado bien.");
                              assert.equal(c[1], BigInt(calificaciones[ai][ei][1]), "La nota de una calificacion no se ha guardado bien.");
                          }
                      }

               */
    });

    it("Solo puede calificar un profesor.", async () => {
        try {
            await asignatura.write.califica([alumnos[0].addr, 0, 0, 0], {account: desconocido});
        } catch {
            return;
        }
        assert.fail("Solo puede calificar un profesor.");
    });

    it("Un alumno puede consultar su nota.", async () => {
        const alumno = alumnos[1];

        for (let i = 0; i < evaluaciones.length; i++) {
            let c1 = await asignatura.read.miNota([i], {account: alumno.addr});
            assert.equal(c1[0], calificaciones[1][i][0], "El tipo de una calificacion mia no se ha guardado bien.");
            assert.equal(c1[1], BigInt(calificaciones[1][i][1]), "La nota de una calificacion mia no se ha guardado bien.");
        }
    });

    it("Solo pueden llamar a miNota los alumnos matriculados.", async () => {
        try {
            await asignatura.read.miNota([0], {account: desconocido});
        } catch {
            return;
        }
        assert.fail("Solo pueden llamar a miNota los alumnos matriculados.");
    });

});
