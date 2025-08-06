import { Router } from 'express';
import { AgentController } from '../controllers/agentController';

const router = Router();

// POST /api/agents - Create agent
router.post('/', AgentController.createAgent);

// GET /api/agents - Get all agents
router.get('/', AgentController.getAllAgents);

// GET /api/agents/:id - Get agent by ID
router.get('/:id', AgentController.getAgentById);

export default router;