// Importar express
const express = require("express");

// Crear aplicación
const app = express();

// Puerto del servidor
const PORT = 3000;

// Permitir recibir datos JSON
app.use(express.json());

// Arreglo para guardar usuarios temporalmente
let usuarios = [];

/*
=================================================
RUTA PRINCIPAL
=================================================
*/
app.get("/", (req, res) => {

    res.send("API de Stellar Date funcionando correctamente");

});

/*
=================================================
REGISTRO DE USUARIOS EN STELLAR DATE
=================================================
*/
app.post("/registro", (req, res) => {

    // Obtener datos enviados desde Postman
    const { nombre, edad, correo, password, intereses } = req.body;

    // Crear nuevo usuario
    const nuevoUsuario = {
        nombre,
        edad,
        correo,
        password,
        intereses
    };

    // Guardar usuario
    usuarios.push(nuevoUsuario);

    // Respuesta
    res.json({
        mensaje: "Perfil creado correctamente en Stellar Date",
        usuario: nuevoUsuario
    });

});

/*
=================================================
INICIO DE SESIÓN
=================================================
*/
app.post("/login", (req, res) => {

    // Obtener datos enviados
    const { correo, password } = req.body;

    // Buscar usuario
    const usuarioEncontrado = usuarios.find(
        user => user.correo === correo && user.password === password
    );

    // Validar login
    if (usuarioEncontrado) {

        res.json({
            mensaje: `Bienvenido ${usuarioEncontrado.nombre} a Stellar Date`
        });

    } else {

        res.json({
            mensaje: "Correo o contraseña incorrectos"
        });

    }

});

/*
=================================================
MOSTRAR USUARIOS REGISTRADOS
=================================================
*/
app.get("/usuarios", (req, res) => {

    // Mostrar todos los usuarios registrados
    res.json(usuarios);

});

/*
=================================================
AGENDAR CITA
=================================================
*/
app.post("/cita", (req, res) => {

    // Obtener datos enviados
    const { usuario, fecha, lugar } = req.body;

    // Respuesta
    res.json({
        mensaje: `La cita de ${usuario} fue agendada correctamente`,
        fecha,
        lugar
    });

});

// Iniciar servidor
app.listen(PORT, () => {

    console.log(`Servidor funcionando en http://localhost:${PORT}`);

});