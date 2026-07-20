import { SignJWT } from "jose";
import { env } from "../config/env.ts";

const generateOrderNumber = (sequence: number) => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const number = String(sequence).padStart(4, "0");

  return `ORD-${year}${month}${day}-${number}`;
};

// sub = userId, role = userRole, type = access | refresh

export const generateToken = async (
  sub: string,
  role: string,
  type: "access" | "refresh",
) => {
  const JWT_SECRET = env.JWT_SECRET;
  const secret = new TextEncoder().encode(JWT_SECRET);

  const token = await new SignJWT({ sub, role, type })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(type === "access" ? "15m" : "7d")
    .sign(secret);

  return token;
};
