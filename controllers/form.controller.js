const formModel = require("../models/form.model");

exports.recibirFormulario  = (req, res) => {
    const { nombre, email, telefono } = req.body;

    // Validaciones
    if (!nombre || nombre.length < 3) {
        return res.status(400).send("Nombre inválido");
    }

    if (!email || !email.includes("@")) {
        return res.status(400).send("Email inválido");
    }

    if (!/^[0-9]{10}$/.test(telefono)) {
        return res.status(400).send("Teléfono inválido");
    }

    // Guardar datos (MODELO)
    const savedData = formModel.save({
        nombre,
        email,
        telefono
    });

    // Respuesta
    res.send(`
        <h2>Datos guardados correctamente</h2>
        <pre>${JSON.stringify(savedData, null, 2)}</pre>
        <a href="/">Volver</a>
    `);
};
