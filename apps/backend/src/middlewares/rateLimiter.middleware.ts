import rateLimit from "express-rate-limit";
import logger from "../utils/logger";

const standardRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  handler: (req, res, next, options) => {
    logger.warn(`Rate limit exceeded for IP: ${req.ip}. Path: ${req.originalUrl}.`);
    res.status(options.statusCode).send(options.message);
  }
});

// A potentially more restrictive rate limiter for authentication routes could be added here
// const authRateLimiter = rateLimit({
//   windowMs: 5 * 60 * 1000, // 5 minutes
//   max: 10, // Limit each IP to 10 requests per windowMs for auth routes
//   message: "Too many authentication attempts from this IP, please try again after 5 minutes",
//   standardHeaders: true,
//   legacyHeaders: false,
//   handler: (req, res, next, options) => {
//     logger.warn(`Auth rate limit exceeded for IP: ${req.ip}. Path: ${req.originalUrl}.`);
//     res.status(options.statusCode).send(options.message);
//   }
// });

export { standardRateLimiter };