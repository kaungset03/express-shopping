import type {
  Response,
  Request,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import { env } from "../config/env.ts";

const errorHandler: ErrorRequestHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  res.status(err.statusCode).json({
    error: err.status,
    message: err.message,
    stack: env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default errorHandler;
