import { Request, Response } from 'express';
import { HospitalService } from '../services/hospitalService';

export class HospitalController {
  
  // Create hospital
  static async createHospital(req: Request, res: Response): Promise<void> {
    try {
      const { name, code, address, phone, email } = req.body;
      
      if (!name || !code || !address || !phone || !email) {
        res.status(400).json({
          success: false,
          message: 'name, code, address, phone, and email are required'
        });
        return;
      }

      const hospital = await HospitalService.createHospital({
        name, code, address, phone, email
      });

      res.status(201).json({
        success: true,
        message: 'Hospital created successfully',
        data: hospital
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating hospital',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Get all hospitals
  static async getAllHospitals(req: Request, res: Response): Promise<void> {
    try {
      const hospitals = await HospitalService.getAllHospitals();

      res.json({
        success: true,
        count: hospitals.length,
        data: hospitals
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching hospitals',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Get hospital by ID
  static async getHospitalById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const hospital = await HospitalService.getHospitalById(id);

      if (!hospital) {
        res.status(404).json({
          success: false,
          message: 'Hospital not found'
        });
        return;
      }

      res.json({
        success: true,
        data: hospital
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching hospital',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}