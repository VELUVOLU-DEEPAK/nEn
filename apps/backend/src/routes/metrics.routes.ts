import { Router } from 'express';
// import { getMetrics } from '../controllers/metrics.controller'; // Assuming controllers exist

const metricsRouter = Router();

// Example routes (replace with actual controller calls)
metricsRouter.get('/', (req, res) => res.json({ message: 'Get system metrics' }));

export default metricsRouter;
