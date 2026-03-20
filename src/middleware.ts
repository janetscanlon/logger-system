import { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { asyncLocalStorage } from "./context";

export const traceMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const existingTraceId = req.headers["x-trace-id"];
  const traceId =
    (Array.isArray(existingTraceId) ? existingTraceId[0] : existingTraceId) ||
    uuidv4();
  req.headers["x-trace-id"] = traceId;

  asyncLocalStorage.run({ traceId }, () => {
    next();
  });
};
