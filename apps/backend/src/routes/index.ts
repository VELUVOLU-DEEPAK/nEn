import { Router } from 'express';
import authRouter from './auth.routes';
import credRouter from './cred.routes';
import triggersRouter from './triggers.routes';
import workflowRouter from './workflow.routes';
import metricsRouter from './metrics.routes';
import webhookRouter from './webhook.routes';

const router = Router();

// Mount specific routers
router.use('/auth', authRouter);
router.use('/cred', credRouter);
router.use('/triggers', triggersRouter);
router.use('/workflow', workflowRouter);
router.use('/metrics', metricsRouter);
router.use('/webhook', webhookRouter);

export default router;
