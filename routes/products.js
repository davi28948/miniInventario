// routes/products.js
import express from 'express';
import verifyToken from '../middleware/verifyToken.js';
import {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  generarDescripcion,
  sugerirPrecio
} from '../controllers/productsController.js';

const router = express.Router();

// Todas las rutas están protegidas con verifyToken
router.get('/', verifyToken, getProducts);                // Listar productos
router.post('/', verifyToken, createProduct);             // Crear producto
router.get('/:id', verifyToken, getProductById);          // Obtener producto por ID
router.put('/:id', verifyToken, updateProduct);           // Actualizar producto
router.delete('/:id', verifyToken, deleteProduct);        // Eliminar producto

// IA: Generar descripción
router.post('/generar-descripcion', verifyToken, generarDescripcion);

// IA: Sugerir precio
router.post('/sugerir-precio', verifyToken, sugerirPrecio);

export default router;
