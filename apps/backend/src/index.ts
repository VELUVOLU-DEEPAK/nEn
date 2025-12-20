import { startTracing } from "./utils/tracing";
startTracing();

import cookieParser from "cookie-parser";
import express, { urlencoded } from "express";
import cors from "cors";
import { httpRequestCounter, httpRequestDuration } from "./utils/metrics";
import { correlationIdMiddleware } from "./middlewares/correlationId.middleware";
import logger from "./utils/logger";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = process.env.BACKEND_PORT || 3000

const allowedOrigins = [
  "http://localhost:5173",
  "http://nen.jagjeevan.me",
  "https://nen.jagjeevan.me",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(cookieParser());
app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(correlationIdMiddleware);

const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10, // Limit each IP to 10 requests per windowMs for auth routes
  message: "Too many authentication attempts from this IP, please try again after 5 minutes",
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path.startsWith("/api/v1/auth"), // Skip if it's an auth route, as authLimiter handles it
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = (Date.now() - start) / 1000;
    httpRequestCounter.inc({ method: req.method, route: req.path, status_code: res.statusCode });
    httpRequestDuration.observe({ method: req.method, route: req.path, status_code: res.statusCode }, duration);
  });
  next();
});

import v1 from "./routes"
import metricsRouter from "./routes/metrics.routes";
import { errorHandler } from "./middlewares/error.middleware";

app.use("/api/v1/auth", authLimiter); // Apply stricter limit to auth routes
app.use("/api/v1", apiLimiter, v1); // Apply general limit to all other v1 routes (skip handles /auth)
app.use("/", metricsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Backend server listening on port ${PORT}`);
});
