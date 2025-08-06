import { Request, Response } from 'express';
import { SampleService } from '../services/sampleService';

export class SampleController {
  
  // Add new sample
  static async createSample(req: Request, res: Response): Promise<void> {
    try {
      const { hospitalId, patientName, sampleType, scheduledPickupTime, address } = req.body;
      
      // Validate required fields
      if (!hospitalId || !patientName || !sampleType || !scheduledPickupTime || !address) {
        res.status(400).json({
          success: false,
          message: 'hospitalId, patientName, sampleType, scheduledPickupTime, and address are required'
        });
        return;
      }

      const sample = await SampleService.createSample({
        hospitalId,
        patientName,
        sampleType,
        scheduledPickupTime: new Date(scheduledPickupTime),
        address
      });

      res.status(201).json({
        success: true,
        message: 'Sample created successfully',
        data: sample
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating sample',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Mark sample collected
  static async markSampleCollected(req: Request, res: Response): Promise<void> {
    try {
      const { sampleId } = req.params;
      const { agentId } = req.body;

      if (!agentId) {
        res.status(400).json({
          success: false,
          message: 'Agent ID is required'
        });
        return;
      }

      const sample = await SampleService.markSampleCollected(sampleId, agentId);

      if (!sample) {
        res.status(404).json({
          success: false,
          message: 'Sample not found or already collected'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Sample marked as collected',
        data: sample
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error marking sample as collected',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Fetch samples for an agent
  static async getSamplesForAgent(req: Request, res: Response): Promise<void> {
    try {
      const { agentId } = req.params;
      const { status } = req.query;

      const samples = await SampleService.getSamplesForAgent(agentId, status as string);

      res.json({
        success: true,
        count: samples.length,
        data: samples
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching samples for agent',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Get all samples (with filters)
  static async getAllSamples(req: Request, res: Response): Promise<void> {
    try {
      const { hospitalId, status } = req.query;
      
      const filters = {
        hospitalId: hospitalId as string,
        status: status as string
      };

      const samples = await SampleService.getAllSamples(filters);

      res.json({
        success: true,
        count: samples.length,
        data: samples
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching samples',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Get sample by ID
  static async getSampleById(req: Request, res: Response): Promise<void> {
    try {
      const { sampleId } = req.params;

      const sample = await SampleService.getSampleById(sampleId);

      if (!sample) {
        res.status(404).json({
          success: false,
          message: 'Sample not found'
        });
        return;
      }

      res.json({
        success: true,
        data: sample
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching sample',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}