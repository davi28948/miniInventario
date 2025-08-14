import Venta from '../models/Venta.js';

// Obtener todas las ventas
export const getVentas = async (req, res) => {
  try {
    const ventas = await Venta.find()
      .populate('cliente', 'nombre email')
      .populate('productos.producto', 'nombre precio');
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las ventas' });
  }
};

// Crear una venta
export const createVenta = async (req, res) => {
  try {
    const nuevaVenta = new Venta(req.body);
    await nuevaVenta.save();
    res.status(201).json(nuevaVenta);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear la venta', error });
  }
};

// Obtener venta por ID
export const getVentaById = async (req, res) => {
  try {
    const venta = await Venta.findById(req.params.id)
      .populate('cliente', 'nombre email')
      .populate('productos.producto', 'nombre precio');
    if (!venta) return res.status(404).json({ message: 'Venta no encontrada' });
    res.json(venta);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la venta' });
  }
};

// Actualizar venta
export const updateVenta = async (req, res) => {
  try {
    const ventaActualizada = await Venta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ventaActualizada) return res.status(404).json({ message: 'Venta no encontrada' });
    res.json(ventaActualizada);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar la venta' });
  }
};

// Eliminar venta
export const deleteVenta = async (req, res) => {
  try {
    const ventaEliminada = await Venta.findByIdAndDelete(req.params.id);
    if (!ventaEliminada) return res.status(404).json({ message: 'Venta no encontrada' });
    res.json({ message: 'Venta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la venta' });
  }
};
