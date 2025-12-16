import { rateLimit } from 'express-rate-limit';
import { CustomError } from '../utils/CustomError';
import { StatusCodes } from 'http-status-codes';

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login requests per windowMs
  message: 'Too many login attempts from this IP, please try again after 15 minutes',
  handler: (req, res, next, options) => {
    throw new CustomError(options.message, StatusCodes.TOO_MANY_REQUESTS);
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

const apiRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again after an hour',
  handler: (req, res, next, options) => {
    throw new CustomError(options.message, StatusCodes.TOO_MANY_REQUESTS);
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export { loginRateLimiter, apiRateLimiter };