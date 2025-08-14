// Cargar variables de entorno
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import conectarDB from './config/db.js';

// Rutas
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import clientRoutes from './routes/clients.js';
import ventaRoutes from './routes/ventas.js';

const app = express();

// Conexión a la base de datos
conectarDB();

// Middleware para parsear JSON
app.use(express.json());

// Rutas API
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/clients', clientRoutes);
app.use('/ventas', ventaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('✅ Servidor funcionando correctamente');
});

// Puerto de escucha
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
  console.log(`🔑 JWT_SECRET cargado: ${process.env.JWT_SECRET ? 'OK' : 'NO CARGADO'}`);
});

//hola a todos
