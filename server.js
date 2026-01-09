const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// IMPORTAR RUTAS (NOMBRE CORRECTO)
const formRoutes = require("./routes/form.routes");

// USAR RUTAS (RUTA + VARIABLE CORRECTA)
app.use("/api", formRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
