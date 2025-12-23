import { Router } from 'express';
import { authRateLimiter } from '../middlewares/rateLimiter.middleware';
// import { registerUser, loginUser, logoutUser } from '../controllers/auth.controller'; // Assuming controllers exist

const authRouter = Router();

// Apply a stricter rate limiter specifically to login and register routes
authRouter.post('/register', authRateLimiter, (req, res) => res.json({ message: 'User registration' })); // Example
authRouter.post('/login', authRateLimiter, (req, res) => res.json({ message: 'User login' })); // Example

// Other auth routes can use the general API rate limiter applied globally or have no specific limit if less sensitive
authRouter.post('/logout', (req, res) => res.json({ message: 'User logout' })); // Example
authRouter.get('/me', (req, res) => res.json({ message: 'Get current user info' })); // Example

export default authRouter;
