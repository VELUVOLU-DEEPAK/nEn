import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { apiRateLimiter } from './middlewares/rateLimiter.middleware';
import authRoutes from './routes/auth.routes';
// Assuming other route imports exist or will be added as needed
// import credRoutes from './routes/cred.routes';
// import triggersRoutes from './routes/triggers.routes';
// import workflowRoutes from './routes/workflow.routes';
// import metricsRoutes from './routes/metrics.routes';
// import webhookRoutes from './routes/webhook.routes';

const app = express();

// Apply global API rate limiter before other middlewares to protect all endpoints by default
app.use(apiRateLimiter);

// Standard Express middlewares
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public')); // Assuming a public folder for static assets
app.use(cookieParser());
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000', // Adjust as per your frontend URL
    credentials: true
}));

// Route mounting
app.use('/api/v1/auth', authRoutes);
// app.use('/api/v1/creds', credRoutes);
// app.use('/api/v1/triggers', triggersRoutes);
// app.use('/api/v1/workflows', workflowRoutes);
// app.use('/api/v1/metrics', metricsRoutes);
// app.use('/api/v1/webhooks', webhookRoutes);

// Basic error handling middleware (placeholder, assumes an error handler exists or will be created)
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Something went wrong!'
  });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});