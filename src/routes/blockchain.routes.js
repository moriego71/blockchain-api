// blockchain.routes.js
// Define qué endpoint llama a qué función

const express = require('express');
const router = express.Router();

const controller = require('../controllers/blockchain.controller');

// COPIO REFERENCIAS A LAS FUNCIONES
const addData = controller.addData;
const getChain = controller.getChain;
const validate = controller.validate;

router.post('/data', addData);
router.get('/chain', getChain);
router.get('/validate', validate);

module.exports = router;

// Las rutas definen el mapeo entre endpoints HTTP y funciones del controller. Utilizo Express Router para modularizar la API y mantener separadas las responsabilidades.