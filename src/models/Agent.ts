import mongoose, { Document, Schema } from 'mongoose';

export interface IAgent extends Document {
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  isActive: boolean;
}

const agentSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  employeeId: {
    type: String,
    required: true,
    unique: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

export const Agent = mongoose.models.Agents || mongoose.model<IAgent>('Agents', agentSchema);