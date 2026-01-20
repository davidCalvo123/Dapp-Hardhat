// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract Asignatura {

    // ================================
    //          Version y roles
    // ================================
    string public version = "Full";

    address public owner;
    address public coordinador;
    bool public cerrada;

    // ================================
    //          Propiedades básicas
    // ================================
    string public nombre;
    string public curso;

    // ================================
    //          Estructuras
    // ================================
    struct DatosProfesor {
        string nombre;
    }

    struct DatosAlumno {
        string nombre;
        string dni;
        string email;
    }

    struct Evaluacion {
        string nombre;
        uint fecha;
        uint porcentaje;
        uint minimo;
    }

    enum TipoNota { Empty, NP, Normal }

    struct Nota {
        TipoNota tipo;
        uint calificacion;
    }

    // ================================
    //          Mappings y arrays
    // ================================
    mapping(address => DatosProfesor) public datosProfesor;
    address[] public profesores;

    mapping(address => DatosAlumno) public datosAlumno;
    address[] public matriculas;

    mapping(string => bool) dniUsado;

    Evaluacion[] public evaluaciones;
    mapping(address => mapping(uint => Nota)) public calificaciones;

    // ================================
    //          Eventos
    // ================================
    event CoordinadorAsignado(address addr);
    event AsignaturaCerrada();
    event ProfesorCreado(address addr, string nombre);
    event MatriculaCreada(address addr, string nombre, string dni, string email);
    event EvaluacionCreada(uint evaluacionId, string nombre, uint fecha, uint porcentaje, uint minimo);
    event Calificacion(address alumno, uint evaluacionId, TipoNota tipo, uint calificacion);

    // ================================
    //          Errores
    // ================================
    error NombreAsignaturaVacioError();
    error CursoAsignaturaVacioError();
    error ProfesorYaExisteError(address addr);
    error NombreProfesorVacioError(address addr);
    error NombreAlumnoVacioError(address addr);
    error DNIAlumnoVacioError(address addr);
    error DNIDuplicadoError(address addr, string dni);
    error PermisosError(address addr, string detalles);
    error EvaluacionNoexisteError(uint evaluacionId);
    error CalificacionNoValidaError(address alumno, uint evaluacionId, uint calificacion);
    error AlumnoNoExisteError(address addr);
    error AsignaturaCerradaError();
    error DineroError(address addr);

    // ================================
    //          Constructor
    // ================================
    constructor(string memory _nombre, string memory _curso) {
        if (bytes(_nombre).length == 0) revert NombreAsignaturaVacioError();
        if (bytes(_curso).length == 0) revert CursoAsignaturaVacioError();

        owner = msg.sender;
        nombre = _nombre;
        curso = _curso;
        cerrada = false;
    }

    // ================================
    //          Modificadores
    // ================================
    modifier soloOwner() {
        if (msg.sender != owner)
            revert PermisosError(msg.sender, "Solo el owner puede ejecutar esto");
        _;
    }

    modifier soloCoordinador() {
        if (msg.sender != coordinador)
            revert PermisosError(msg.sender, "Solo el coordinador puede ejecutar esto");
        _;
    }

    modifier soloProfesor() {
        if (bytes(datosProfesor[msg.sender].nombre).length == 0)
            revert PermisosError(msg.sender, "Solo profesores pueden ejecutar esto");
        _;
    }

    modifier soloMatriculados() {
        if (!estaMatriculado(msg.sender))
            revert PermisosError(msg.sender, "Solo alumnos matriculados pueden ejecutar esto");
        _;
    }

    modifier soloNoMatriculados() {
        if (estaMatriculado(msg.sender))
            revert PermisosError(msg.sender, "Solo alumnos no matriculados pueden ejecutar esto");
        _;
    }

    modifier soloAbierta() {
        if (cerrada)
            revert AsignaturaCerradaError();
        _;
    }

    // ================================
    //          Control
    // ================================
    function setCoordinador(address addr) public soloOwner soloAbierta {
        coordinador = addr;
        emit CoordinadorAsignado(addr);
    }

    function cerrar() public soloCoordinador soloAbierta {
        cerrada = true;
        emit AsignaturaCerrada();
    }

    receive() external payable {
        revert DineroError(msg.sender);
    }

    // ================================
    //          Profesores
    // ================================
    function addProfesor(address _addr, string memory _nombre) public soloOwner soloAbierta {
        if (bytes(_nombre).length == 0)
            revert NombreProfesorVacioError(_addr);
        if (bytes(datosProfesor[_addr].nombre).length != 0)
            revert ProfesorYaExisteError(_addr);

        datosProfesor[_addr] = DatosProfesor(_nombre);
        profesores.push(_addr);
        emit ProfesorCreado(_addr, _nombre);
    }

    function profesoresLength() public view returns (uint) {
        return profesores.length;
    }

    // ================================
    //          Alumnos
    // ================================
    function automatricula(string memory _nombre, string memory _dni, string memory _email)
        public
        soloNoMatriculados
        soloAbierta
    {
        if (bytes(_nombre).length == 0) revert NombreAlumnoVacioError(msg.sender);
        if (bytes(_dni).length == 0) revert DNIAlumnoVacioError(msg.sender);
        if (dniUsado[_dni]) revert DNIDuplicadoError(msg.sender, _dni);

        datosAlumno[msg.sender] = DatosAlumno(_nombre, _dni, _email);
        matriculas.push(msg.sender);
        dniUsado[_dni] = true;

        emit MatriculaCreada(msg.sender, _nombre, _dni, _email);
    }

    function matricular(address _addr, string memory _nombre, string memory _dni, string memory _email)
        public
        soloOwner
        soloAbierta
    {
        if (bytes(_nombre).length == 0) revert NombreAlumnoVacioError(_addr);
        if (bytes(_dni).length == 0) revert DNIAlumnoVacioError(_addr);
        if (dniUsado[_dni]) revert DNIDuplicadoError(_addr, _dni);

        datosAlumno[_addr] = DatosAlumno(_nombre, _dni, _email);
        matriculas.push(_addr);
        dniUsado[_dni] = true;

        emit MatriculaCreada(_addr, _nombre, _dni, _email);
    }

    function matriculasLength() public view returns (uint) {
        return matriculas.length;
    }

    function quienSoy()
        public
        view
        soloMatriculados
        returns (string memory _nombre, string memory _dni, string memory _email)
    {
        DatosAlumno memory datos = datosAlumno[msg.sender];
        return (datos.nombre, datos.dni, datos.email);
    }

    function estaMatriculado(address alumno) private view returns (bool) {
        return bytes(datosAlumno[alumno].dni).length != 0;
    }

    // ================================
    //          Evaluaciones
    // ================================
    function creaEvaluacion(
        string memory _nombre,
        uint _fecha,
        uint _porcentaje,
        uint _minimo
    )
        public
        soloCoordinador
        soloAbierta
        returns (uint)
    {
        if (bytes(_nombre).length == 0) revert NombreProfesorVacioError(msg.sender);

        evaluaciones.push(Evaluacion(_nombre, _fecha, _porcentaje, _minimo));
        uint id = evaluaciones.length - 1;

        emit EvaluacionCreada(id, _nombre, _fecha, _porcentaje, _minimo);
        return id;
    }

    function evaluacionesLength() public view returns (uint) {
        return evaluaciones.length;
    }

    // ================================
    //          Calificaciones
    // ================================
    function califica(address alumno, uint evaluacionId, TipoNota tipo, uint calificacion)
        public
        soloProfesor
        soloAbierta
    {
        if (!estaMatriculado(alumno)) revert AlumnoNoExisteError(alumno);
        if (evaluacionId >= evaluaciones.length) revert EvaluacionNoexisteError(evaluacionId);
        if (calificacion > 1000) revert CalificacionNoValidaError(alumno, evaluacionId, calificacion);

        calificaciones[alumno][evaluacionId] = Nota(tipo, calificacion);
        emit Calificacion(alumno, evaluacionId, tipo, calificacion);
    }

    function miNota(uint evaluacionId)
        public
        view
        soloMatriculados
        returns (TipoNota tipo, uint calificacion)
    {
        if (evaluacionId >= evaluaciones.length) revert EvaluacionNoexisteError(evaluacionId);

        Nota memory nota = calificaciones[msg.sender][evaluacionId];
        return (nota.tipo, nota.calificacion);
    }

    // ================================
    //          Notas finales
    // ================================
    function miNotaFinal() public view soloMatriculados returns (TipoNota tipo, uint calificacion) {
        return _notaFinal(msg.sender);
    }

    function notaFinal(address _addr)
        public
        view
        soloCoordinador
        returns (TipoNota tipo, uint calificacion)
    {
        if (!estaMatriculado(_addr)) revert AlumnoNoExisteError(_addr);
        return _notaFinal(_addr);
    }

        function _notaFinal(address alumno) private view returns (TipoNota tipo, uint calificacion) {
        uint ponderado = 0;
        bool algunEmpty = false;
        bool algunNP = false;

        for (uint i = 0; i < evaluaciones.length; i++) {
            Nota memory nota = calificaciones[alumno][i];
            Evaluacion memory ev = evaluaciones[i];

            // Detectamos si falta alguna nota
            if (nota.tipo == TipoNota.Empty) {
                algunEmpty = true;
            }

            // Detectamos si existe algún NP explícito
            if (nota.tipo == TipoNota.NP) {
                algunNP = true;
            }

            // Solo las notas normales suman a la nota final
            if (nota.tipo == TipoNota.Normal) {
                // calificacion está en [0,1000], porcentaje en [0,100]
                // Esto deja ponderado también en [0,1000]
                ponderado += (nota.calificacion * ev.porcentaje) / 100;
            }
        }

        // Si falta alguna nota → Empty
        if (algunEmpty) return (TipoNota.Empty, 0);

        // Si todas las notas son NP (no hay puntos) → NP
        if (algunNP && ponderado == 0) return (TipoNota.NP, 0);

        uint notaCalculada = ponderado;

        // Si hay algún NP pero se han sacado puntos, se limita a 4.99
        if (notaCalculada > 499 && algunNP) {
            notaCalculada = 499;
        }

        return (TipoNota.Normal, notaCalculada);
    }
}