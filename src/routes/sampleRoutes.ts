import { Router } from 'express';
import { SampleController } from '../controllers/sampleController';

const router = Router();

// POST /api/samples - Add new sample
router.post('/', SampleController.createSample);

// GET /api/samples - Get all samples with filters
router.get('/', SampleController.getAllSamples);

// GET /api/samples/:sampleId - Get sample by ID
router.get('/:sampleId', SampleController.getSampleById);

// PUT /api/samples/:sampleId/collect - Mark sample collected
router.put('/:sampleId/collect', SampleController.markSampleCollected);

// GET /api/samples/agent/:agentId - Fetch samples for an agent
router.get('/agent/:agentId',  SampleController.getSamplesForAgent);

export default router;