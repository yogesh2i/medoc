import mongoose, { Document, Schema } from 'mongoose';

export interface ISample extends Document {
  sampleId: string;
  hospitalId: mongoose.Types.ObjectId;
  agentId?: mongoose.Types.ObjectId;
  patientName: string;
  sampleType: 'blood' | 'urine' | 'tissue' | 'other';
  status: 'scheduled' | 'assigned' | 'collected' | 'delivered';
  scheduledPickupTime: Date;
  actualPickupTime?: Date;
  address: string;
}

const sampleSchema: Schema = new Schema({
  sampleId: {
    type: String,
    required: true,
    unique: true,
    default: () => `sample-${new Date().getTime()}`
  },
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospitals',
    required: true
  },
  agentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agents',
    default: null
  },
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  sampleType: {
    type: String,
    enum: ['blood', 'urine', 'tissue',  'other'],
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'assigned', 'collected', 'delivered'],
    default: 'scheduled'
  },
  scheduledPickupTime: {
    type: Date,
    required: true
  },
  actualPickupTime: {
    type: Date,
    default: null
  },
  address: {
    type: String,
    required: true
  }
});


export const Sample = mongoose.models.Samples || mongoose.model<ISample>('Samples', sampleSchema);