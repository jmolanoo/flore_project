import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  capacity: { type: Number, required: true },
  zone: { type: String, enum: ['vip', 'terraza', 'principal'], required: true },
}, { timestamps: true });

export default mongoose.model('Table', tableSchema);
