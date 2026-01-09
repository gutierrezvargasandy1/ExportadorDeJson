const express = require('express');
const router = express.Router();
const { recibirFormulario } = require('../controllers/form.controller');

router.post('/formulario', recibirFormulario);

module.exports = router;
