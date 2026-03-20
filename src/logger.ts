import winston from "winston";
import { asyncLocalStorage } from "./context";

const createLogger = (service: string) => {
  return winston.createLogger({
    level: process.env.LOG_LEVEL || "info",
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.printf((info) => {
        const context = asyncLocalStorage.getStore();
        const traceId = context?.traceId || "no-trace-id";
        return JSON.stringify({ ...info, traceId });
      }),
    ),
    defaultMeta: { service },
    transports: [new winston.transports.Console()],
  });
};

export default createLogger;
