// register
// login
// logout
import express from "express";
import { validateBody } from "../../middlewares/validate.ts";
import {
  loginUser,
  logoutUser,
  refreshToken,
  registerUser,
} from "./auth.controller.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";
import refreshTokenHandler from "../../middlewares/refreshTokenHandler.ts";

const authRouter = express.Router();

authRouter.post("/register", validateBody(registerSchema), registerUser);
authRouter.post("/login", validateBody(loginSchema), loginUser);
authRouter.post("/logout", logoutUser);
authRouter.post("/refresh", refreshTokenHandler, refreshToken);

export default authRouter;
