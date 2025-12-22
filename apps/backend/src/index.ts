import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import mainRouter from './routes/index'; // Import the main router

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*', // Adjust as per your frontend URL
  credentials: true,
}));

// Basic route for health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Backend is healthy!' });
});

// Use the main router for all API routes, where rate limiters are applied
app.use('/api', mainRouter);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});