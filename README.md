# Asignatura Full DApp

Este repositorio contiene el desarrollo de una **aplicación descentralizada (dApp)** para la gestión académica de una asignatura, basada en un **smart contract en Ethereum** y un **frontend web interactivo**.  
El proyecto ha sido desarrollado como parte de una práctica académica final del Máster Universitario en Ingeniería de Telecomunicación.

La aplicación se apoya en un **nodo de desarrollo local Hardhat**, utiliza **MetaMask** para la gestión de identidades y conexión a la red, y emplea **Wagmi** como capa de comunicación entre el frontend y el contrato inteligente.

---

## 🧠 Visión general

La dApp se construye sobre el contrato inteligente **Asignatura Full**, desarrollado previamente, y amplía una versión base incorporando control de permisos, gestión de roles y distintas vistas de usuario en función del estado del contrato y de la cuenta conectada.

El objetivo principal del proyecto es **integrar tecnologías Web3 modernas** en una aplicación web funcional, combinando desarrollo frontend, smart contracts y herramientas de desarrollo blockchain.

---

## 🧩 Arquitectura del proyecto

El repositorio se divide en dos grandes bloques:
```
ASIGNATURAFULL/
├── dapp/       # Frontend web (Vite + Wagmi)
└── hardhat/    # Smart contracts y nodo de desarrollo local
```
### 🔹 Frontend (`dapp/`)
- Aplicación web desarrollada con **Vite**
- Interacción con el contrato inteligente mediante **Wagmi**
- Conexión a la wallet del usuario a través de **MetaMask**
- Renderizado dinámico de la interfaz en función del rol del usuario y del estado del contrato

### 🔹 Backend blockchain (`hardhat/`)
- Proyecto **Hardhat** para desarrollo y despliegue de contratos
- Smart contracts escritos en **Solidity**
- Red Ethereum local para pruebas y desarrollo
- Scripts y tests asociados al contrato

---

## 🔐 Identidad y conexión a la red

La aplicación **no gestiona usuarios tradicionales** (usuario/contraseña).  
En su lugar:

- **MetaMask** identifica al usuario mediante su dirección Ethereum
- La cuenta seleccionada en MetaMask define el rol del usuario dentro de la dApp
- La conexión se realiza contra un **nodo Hardhat local**, lo que permite:
  - Desarrollo sin costes reales
  - Control total del estado de la red
  - Simulación de distintos roles y escenarios

Este enfoque sigue el modelo habitual de las aplicaciones descentralizadas modernas.

---

## ⚙️ Tecnologías utilizadas

- **Solidity** – Desarrollo del smart contract
- **Hardhat** – Entorno de desarrollo y red local Ethereum
- **Wagmi** – Hooks y utilidades para interactuar con contratos
- **MetaMask** – Wallet y proveedor Web3
- **Vite** – Bundler y entorno de desarrollo frontend
- **JavaScript**
- **HTML / CSS**

---

## 🚀 Despliegue y ejecución

El proyecto se ejecuta mediante scripts centralizados definidos en la **raíz del repositorio**, que automatizan el arranque de la red local, el despliegue del contrato y el lanzamiento del frontend.

### 1️⃣ Iniciar la red local Hardha 
En un primer terminal:
```bash
npm run node
```
### 2️⃣ Compilar y desplegar el contrato 
En un segundo terminal:
```bash
npm run clean
npm run compile
npm run deploy
npm run cjson
npm run rellenar
```
Estos comandos compilan el contrato, lo despliegan en la red local Hardhat y generan los archivos necesarios para la comunicación con el frontend.

### 3️⃣ Lanzar el frontend
```bash
npm start
```
