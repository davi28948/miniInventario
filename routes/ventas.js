import express from 'express';
import verifyToken from '../middleware/verifyToken.js';
import {
  getVentas,
  createVenta,
  getVentaById,
  updateVenta,
  deleteVenta
} from '../controllers/ventaController.js';

const router = express.Router();

router.get('/', verifyToken, getVentas);
router.post('/', verifyToken, createVenta);
router.get('/:id', verifyToken, getVentaById);
router.put('/:id', verifyToken, updateVenta);
router.delete('/:id', verifyToken, deleteVenta);

export default router;
