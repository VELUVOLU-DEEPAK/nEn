import { Router } from 'express';
import authRouter from './auth.routes';
import credRouter from './cred.routes';
import workflowRouter from './workflow.routes';
import triggersRouter from './triggers.routes';
import webhookRouter from './webhook.routes';
import metricsRouter from './metrics.routes';
import { apiRateLimiter } from '../middlewares/rateLimit.middleware'; // Import apiRateLimiter

const router = Router();

// Apply apiRateLimiter to all routes under /api initially.
// Specific sub-routers (like auth, webhooks) will apply their own more specific rate limiters,
// which will effectively override this for their paths.
router.use(apiRateLimiter);

// Individual route registrations
router.use('/auth', authRouter);
router.use('/creds', credRouter);
router.use('/workflows', workflowRouter);
router.use('/triggers', triggersRouter);
router.use('/webhooks', webhookRouter);
router.use('/metrics', metricsRouter);

export default router;