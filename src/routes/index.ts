import { Router, Request, Response } from 'express';

const router = Router();

// Root route
router.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to your Express.js TypeScript API!',
    status: 'success',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});


export default router;
