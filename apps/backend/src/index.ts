import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { logger } from './utils/logger';
import { correlationIdMiddleware } from './middlewares/correlationId.middleware';
import { errorHandler } from './middlewares/error.middleware';
import { apiRateLimiter } from './middlewares/rateLimiter.middleware';

// Import routes
import authRoutes from './routes/auth.routes';
import workflowRoutes from './routes/workflow.routes';
import triggerRoutes from './routes/triggers.routes';
import credRoutes from './routes/cred.routes';
import webhookRoutes from './routes/webhook.routes';
import metricsRoutes from './routes/metrics.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(correlationIdMiddleware);

// Apply general API rate limiter to all incoming requests before route handlers
app.use(apiRateLimiter);

// Route handlers
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/workflow', workflowRoutes);
app.use('/api/v1/trigger', triggerRoutes);
app.use('/api/v1/cred', credRoutes);
app.use('/api/v1/webhook', webhookRoutes);
app.use('/api/v1/metrics', metricsRoutes);

// Health check endpoint (common for backend services)
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Backend service is healthy' });
});

// Error handling middleware should be the last middleware
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
  logger.info(`CORS_ORIGIN: ${process.env.CORS_ORIGIN}`);
});