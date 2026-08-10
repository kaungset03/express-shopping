import type { NextFunction, Request, Response } from "express";
import { jwtVerify } from "jose/jwt/verify";
import { env } from "../config/env.ts";
import ca from "zod/v4/locales/ca.cjs";
import { findValidRefreshToken } from "../features/auth/auth.repository.ts";

const refreshTokenHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(400).json({ message: "Refresh token is required" });
  }

  try {
    const REFRESH_SECRET = env.REFRESH_SECRET;
    const secret = new TextEncoder().encode(REFRESH_SECRET);
    const { payload } = await jwtVerify(refreshToken, secret);

    // check if the token type is refresh
    if (payload.type !== "refresh") {
      return res.status(403).json({ message: "Invalid token type" });
    }

    // check token in the database
    const validRefreshToken = await findValidRefreshToken(refreshToken);
    if (!validRefreshToken) {
      return res.status(403).json({ message: "Refresh token is invalid" });
    }

    req.user = payload;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Refresh token is invalid" });
  }
};

export default refreshTokenHandler;
