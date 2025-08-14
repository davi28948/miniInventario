import Product from '../models/Product.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Obtener todos los productos
export const getProducts = async (req, res) => {
  try {
    const productos = await Product.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los productos' });
  }
};

// Crear un nuevo producto
export const createProduct = async (req, res) => {
  try {
    const nuevoProducto = new Product(req.body);
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear el producto', error });
  }
};

// Obtener un producto por ID
export const getProductById = async (req, res) => {
  try {
    const producto = await Product.findById(req.params.id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el producto' });
  }
};

// Actualizar producto
export const updateProduct = async (req, res) => {
  try {
    const productoActualizado = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!productoActualizado) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(productoActualizado);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar el producto' });
  }
};

// Eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const productoEliminado = await Product.findByIdAndDelete(req.params.id);
    if (!productoEliminado) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el producto' });
  }
};

// 🎯 IA: Generar Descripción Automática
export const generarDescripcion = async (req, res) => {
  const { nombre, categoria } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Genera una breve descripción atractiva para un producto llamado "${nombre}" en la categoría "${categoria}".`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const textoGenerado = response.text();

    res.json({ descripcionGenerada: textoGenerado });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al generar descripción', error });
  }
};

// 🎯 IA: Sugerir Precio
export const sugerirPrecio = async (req, res) => {
  const { nombre, categoria } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Sugiere un precio estimado en dólares para un producto llamado "${nombre}" en la categoría "${categoria}". Solo responde con el valor numérico.`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const precioSugerido = response.text();

    res.json({ precioSugerido });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al sugerir precio', error });
  }
};
