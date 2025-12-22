import { Router } from 'express';
import { webhookRateLimiter } from '../middlewares/rateLimit.middleware';
// import { handleWebhook } from '../controllers/webhook.controller'; // Assuming these exist

const router = Router();

// Apply the more lenient webhookRateLimiter to webhook routes
router.use(webhookRateLimiter);

// Placeholder route for handling webhooks
router.post('/:workflowId', (req, res) => res.status(200).json({ message: `Webhook received for workflow ${req.params.workflowId}` }));

export default router;