import { Router } from 'express';
import { HospitalController } from '../controllers/hospitalController';

const router = Router();

// POST /api/hospitals - Create hospital
router.post('/', HospitalController.createHospital);

// GET /api/hospitals - Get all hospitals
router.get('/', HospitalController.getAllHospitals);

// GET /api/hospitals/:id - Get hospital by ID
router.get('/:id', HospitalController.getHospitalById);

export default router;