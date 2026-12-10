import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true, trim: true },
  phone: { type: String, trim: true },
  role: { type: String, enum: ['client', 'employee'], default: 'client' }
}, { timestamps: true });

export default mongoose.model('User', userSchema);