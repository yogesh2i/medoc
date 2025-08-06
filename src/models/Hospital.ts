import mongoose, { Document, Schema } from 'mongoose';

export interface IHospital extends Document {
  name: string;
  code: string;
  address: string;
  phone: string;
  email: string;
  isActive: boolean;
}

const hospitalSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  address: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

export const Hospital = mongoose.models.Hospitals || mongoose.model<IHospital>('Hospitals', hospitalSchema);