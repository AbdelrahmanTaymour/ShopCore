import rateLimit from "express-rate-limit";
import RedisStore from "rate-limit-redis";
import { redis } from "../config/redis";

const isProduction = process.env.NODE_ENV === "production";

export const globalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: isProduction ? 100 : 2000,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisStore({
    sendCommand: (...args: string[]) => (redis.call as any)(...args),
  }),
});
