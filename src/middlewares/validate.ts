import { z } from "zod";
import type { Request, Response, NextFunction } from "express";
import type { ParsedQs } from "qs";
import type { ParamsDictionary } from "express-serve-static-core";

import "express";

declare module "express-serve-static-core" {
  interface Request {
    validatedQuery?: unknown;
  }
}

function validateBody<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        const errorMessages = err.issues.map((issue) => {
          return issue.message;
        });
        return res
          .status(400)
          .json({ error: "Invalid data", message: errorMessages });
      }
      next(err);
    }
  };
}

function validateQuery<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedQuery = schema.parse(req.query) as ParsedQs;
      req.validatedQuery = validatedQuery; 
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        const errorMessages = err.issues.map((issue) => {
          return issue.message;
        });
        return res
          .status(400)
          .json({ error: "Invalid data", message: errorMessages });
      }
      next(err);
    }
  };
}

function validateParams<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedParams = schema.parse(req.params) as ParamsDictionary;
      req.params = validatedParams;
      next();
    } catch (err) {
      if (err instanceof z.ZodError) {
        const errorMessages = err.issues.map((issue) => {
          return issue.message;
        });
        return res
          .status(400)
          .json({ error: "Invalid data", message: errorMessages });
      }
      next(err);
    }
  };
}

export { validateBody, validateQuery, validateParams };
