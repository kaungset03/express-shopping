// register
// login
// logout
import express from "express";
import { validateBody } from "../../middlewares/validate.ts";
import { loginUser, registerUser } from "./auth.controller.ts";
import { loginSchema, registerSchema } from "./auth.schema.ts";

const authRouter = express.Router();

authRouter.post("/register", validateBody(registerSchema), registerUser);
authRouter.post("/login", validateBody(loginSchema), loginUser);

authRouter.post("/logout", (req, res) => {
  // Handle user logout logic here
  res.send("User logged out successfully");
});

export default authRouter;
