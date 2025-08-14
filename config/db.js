import mongoose from 'mongoose';

const conectarDB = async () => {
  try {
    // Usamos la variable de entorno para la URI
    const uri = process.env.MONGO_URI;

    if (!uri) {
      console.error('❌ ERROR: La variable MONGO_URI no está definida en el .env');
      process.exit(1);
    }

    // Conectamos a MongoDB
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB conectado: ${conn.connection.host}:${conn.connection.port}`);
  } catch (error) {
    console.error(`❌ Error al conectar con MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default conectarDB;
