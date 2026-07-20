import type { NextFunction, Request, Response } from "express";
import { jwtVerify } from "jose/jwt/verify";
import { env } from "../config/env.ts";

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const JWT_SECRET = env.JWT_SECRET;
    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    console.log(payload);
    req.user = payload;
    next();
  } catch (error) {
    return next({ statusCode: 401, message: "Invalid token" });
  }
};

export default authenticate;
