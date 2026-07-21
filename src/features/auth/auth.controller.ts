import type { Request, Response } from "express";
import {
  loginService,
  logoutService,
  registerService,
} from "./auth.service.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";
import { generateAccessToken } from "../../utils/utils.ts";

//
export const registerUser = async (req: Request, res: Response) => {
  const data = registerSchema.parse(req.body);
  const { newUser, accessToken, refreshToken } = await registerService(data);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(201).json({
    data: newUser,
    accessToken,
    message: "User registered successfully",
  });
};

export const loginUser = async (req: Request, res: Response) => {
  const data = loginSchema.parse(req.body);
  const { user, accessToken, refreshToken } = await loginService(data);
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    message: "User logged in successfully",
  });
};

export const logoutUser = async (req: Request, res: Response) => {
  // revoke the current refresh token from the database or cache
  const refreshToken = req.cookies.refreshToken;
  await logoutService(refreshToken);
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({
    message: "User logged out successfully",
  });
};

export const refreshToken = async (req: Request, res: Response) => {
  // generate new access token using the refresh token
  // return new access token to the client
  const user = req.user;
  if (!user) {
    return res.status(401).json({ message: "User not authenticated" });
  }
  const accessToken = await generateAccessToken(
    user.sub as string,
    user.role as string,
  );

  res.json({ accessToken });
};
