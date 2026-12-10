import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  cliente: { type: String, required: true },
  mesa: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  fecha: { type: Date, required: true },
  horaInicio: { type: String, required: true }, 
  horaFin: { type: String, required: true },
  estado: { 
    type: String, 
    enum: ['pendiente', 'confirmada', 'cancelada'], 
    default: 'pendiente' 
  }
}, { timestamps: true });

export default mongoose.model('Reservation', reservationSchema);
