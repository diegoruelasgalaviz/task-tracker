import { Router, Request, Response } from 'express';

const router = Router();

// health check - docker needs this
router.get('/health', async (req: Request, res: Response) => {
  try {
    //sometimes db check is needed 
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'task-tracker-backend'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: 'Service unavailable'
    });
  }
});

export default router;