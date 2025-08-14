const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteControllers');
const verificarToken = require('../middlewares/verificarToken'); // Middleware JWT

// Proteger todas las rutas con JWT
router.post('/', verificarToken, clienteController.crearCliente);
router.get('/', verificarToken, clienteController.listarClientes);
router.get('/:id', verificarToken, clienteController.obtenerCliente);
router.put('/:id', verificarToken, clienteController.modificarCliente);
router.delete('/:id', verificarToken, clienteController.eliminarCliente);

module.exports = router;
