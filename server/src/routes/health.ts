import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    product: 'ArthaWise WealthTech API',
    version: '1.0.0',
    hackathon: 'CodeFury 9.0',
    timestamp: new Date().toISOString(),
  });
});

export default router;
