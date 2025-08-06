import { Sample, ISample } from '../models/Sample';
import { Agent } from '../models/Agent';
import { Hospital } from '../models/Hospital';

export interface CreateSampleData {
  hospitalId: string;
  patientName: string;
  sampleType: 'blood' | 'urine' | 'tissue' | 'swab' | 'other';
  scheduledPickupTime: Date;
  address: string;
}

export class SampleService {
  
  // Create a new sample
  static async createSample(sampleData: CreateSampleData): Promise<ISample> {
    const hospital = await Hospital.findById(sampleData.hospitalId);
    if (!hospital) {
      throw new Error('Hospital not found');
    }

    const sample = new Sample(sampleData);
    return await sample.save();
  }

  // Mark sample as collected
  static async markSampleCollected(sampleId: string, agentId: string): Promise<ISample | null> {
    const agent = await Agent.findById(agentId);
    if (!agent) {
      throw new Error('Agent not found');
    }

    return await Sample.findOneAndUpdate(
      { sampleId, status: { $in: ['scheduled', 'assigned'] } },
      {
        status: 'collected',
        actualPickupTime: new Date(),
        agentId
      },
      { new: true }
    ).populate('hospitalId', 'name code')
     .populate('agentId', 'name employeeId');
  }

  // Get samples for an agent
  static async getSamplesForAgent(agentId: string, status?: string): Promise<ISample[]> {
    const query: any = { agentId };
    if (status) query.status = status;

    return await Sample.find(query)
      .populate('hospitalId', 'name code address')
      .populate('agentId', 'name employeeId')
      .sort({ scheduledPickupTime: 1 });
  }

  // Get all samples
  static async getAllSamples(filters: {
    hospitalId?: string;
    status?: string;
  } = {}): Promise<ISample[]> {
    const query: any = {};
    if (filters.hospitalId) query.hospitalId = filters.hospitalId;
    if (filters.status) query.status = filters.status;

    return await Sample.find(query)
      .populate('hospitalId', 'name code')
      .populate('agentId', 'name employeeId')
      .sort({ scheduledPickupTime: 1 });
  }

  // Get a sample by ID
  static async getSampleById(sampleId: string): Promise<ISample | null> {
    return await Sample.findOne({ sampleId })
      .populate('hospitalId', 'name code address')
      .populate('agentId', 'name employeeId');
  }
}