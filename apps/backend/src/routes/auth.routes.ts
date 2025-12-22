import { Router } from 'express';
import { authRateLimiter } from '../middlewares/rateLimiter.middleware';
// Assuming these controller functions exist or will be implemented in auth.controller.ts
import { registerUser, loginUser } from '../controllers/auth.controller'; 

const router = Router();

// Apply stricter authentication rate limiter to login and register routes
router.post('/register', authRateLimiter, registerUser);
router.post('/login', authRateLimiter, loginUser);

// Other auth-related routes (e.g., logout, refresh token) would go here, without the authRateLimiter unless specific reasons require it
// router.post('/logout', logoutUser);

export default router;