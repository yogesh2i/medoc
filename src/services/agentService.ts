import { Agent, IAgent } from '../models/Agent';

export interface CreateAgentData {
  name: string;
  email: string;
  phone: string;
  employeeId: string;
}

export class AgentService {
  
  static async createAgent(agentData: CreateAgentData): Promise<IAgent> {
    const agent = new Agent(agentData);
    return await agent.save();
  }

  static async getAllAgents(): Promise<IAgent[]> {
    return await Agent.find({ isActive: true }).select('-__v');
  }

  static async getAgentById(id: string): Promise<IAgent | null> {
    return await Agent.findById(id).select('-__v');
  }
}