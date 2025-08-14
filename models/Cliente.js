import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    unique: true, 
    required: true 
  },
  telefono: { 
    type: String, 
    required: true 
  },
  direccion: { 
    type: String 
  },
  fechaRegistro: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.model('Cliente', clienteSchema);
