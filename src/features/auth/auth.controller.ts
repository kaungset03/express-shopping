import type { Request, Response } from "express";
import { loginService, registerService } from "./auth.service.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";

//
export const registerUser = async (req: Request, res: Response) => {
  const data = registerSchema.parse(req.body);
  const { newUser, accessToken } = await registerService(data);
  res.status(201).json({
    data: newUser,
    accessToken,
    message: "User registered successfully",
  });
};

export const loginUser = async (req: Request, res: Response) => {
  const data = loginSchema.parse(req.body);
  const { user, accessToken } = await loginService(data);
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
