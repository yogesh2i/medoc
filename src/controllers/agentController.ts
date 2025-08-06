import { Request, Response } from 'express';
import { AgentService } from '../services/agentService';

export class AgentController {
  
  static async createAgent(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, phone, employeeId } = req.body;
      
      if (!name || !email || !phone || !employeeId) {
        res.status(400).json({
          success: false,
          message: 'name, email, phone, and employeeId are required'
        });
        return;
      }

      const agent = await AgentService.createAgent({
        name, email, phone, employeeId
      });

      res.status(201).json({
        success: true,
        message: 'Agent created successfully',
        data: agent
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating agent',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  static async getAllAgents(req: Request, res: Response): Promise<void> {
    try {
      const agents = await AgentService.getAllAgents();

      res.json({
        success: true,
        count: agents.length,
        data: agents
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching agents',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  static async getAgentById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const agent = await AgentService.getAgentById(id);

      if (!agent) {
        res.status(404).json({
          success: false,
          message: 'Agent not found'
        });
        return;
      }

      res.json({
        success: true,
        data: agent
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching agent',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}