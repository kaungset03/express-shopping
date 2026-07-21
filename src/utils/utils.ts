import bcrypt from "bcrypt";
import crypto from "crypto";
import { SignJWT } from "jose";
import { env } from "../config/env.ts";
import { db } from "../db/database.ts";
import { sql } from "drizzle-orm";
import { orderNumberSequence } from "../db/schema.ts";

const generateOrderNumber = (sequence: number) => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const number = String(sequence).padStart(4, "0");

  return `ORD-${year}${month}${day}-${number}`;
};

// sub = userId, role = userRole, type = access
export const generateAccessToken = async (sub: string, role: string) => {
  const JWT_SECRET = env.JWT_SECRET;
  const secret = new TextEncoder().encode(JWT_SECRET);

  const token = await new SignJWT({ sub, role, type: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(secret);

  return token;
};

export const generateRefreshToken = async (sub: string, role: string) => {
  const REFRESH_SECRET = env.REFRESH_SECRET;
  const secret = new TextEncoder().encode(REFRESH_SECRET);

  const token = await new SignJWT({ sub, role, type: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

  return token;
};

// hashed text
export const hashText = async (text: string) => {
  const saltRounds = env.SALT_ROUNDS;
  const hashedText = await bcrypt.hash(text, saltRounds);
  return hashedText;
};

// compare text with hashed text
export const compareHashedText = async (text: string, hashedText: string) => {
  const isMatch = await bcrypt.compare(text, hashedText);
  return isMatch;
};

export const hashRefreshToken = (refreshToken: string) => {
  return crypto.createHash("sha256").update(refreshToken).digest("hex");
};

export const getOrderNumber = async () => {
  const result = await db.execute(
    sql`SELECT nextval('${sql.raw(orderNumberSequence.seqName!)}') AS value`,
  );
  const sequence = result.rows[0].value as number;

  return `ORD-${sequence.toString().padStart(8, "0")}`;
};
