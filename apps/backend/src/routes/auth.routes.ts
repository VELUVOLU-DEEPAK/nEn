import { Router } from 'express';
import { registerUser, loginUser, logoutUser, refreshAccessToken } from '../controllers/auth.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { authRateLimiter } from '../middlewares/rateLimiter.middleware';

const router = Router();

// Public routes with stricter rate limiting for authentication attempts
router.route('/register').post(authRateLimiter, registerUser);
router.route('/login').post(authRateLimiter, loginUser);

// Protected routes (require authentication)
router.route('/logout').post(verifyJWT, logoutUser);
router.route('/refresh-token').post(refreshAccessToken);

export default router;