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

  // Send structured JSON response
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    // Include stack trace only during local development
    stack: env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default errorHandler;