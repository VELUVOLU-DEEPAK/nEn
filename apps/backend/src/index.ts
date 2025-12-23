import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import { apiRateLimiter } from './middlewares/rateLimiter.middleware';
import rootRouter from './routes'; // Assuming a root router exists

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// General Middleware
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(cookieParser());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

// Apply general API rate limiter to all /api/v1 routes
app.use('/api/v1', apiRateLimiter);

// API routes
app.use('/api/v1', rootRouter);

// Basic health check route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
