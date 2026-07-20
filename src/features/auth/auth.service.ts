import type { LoginInput, RegisterInput } from "./auth.schema.ts";
import { createUser, findUserByEmail } from "./auth.repository.ts";
import { generateToken } from "../../utils/utils.ts";

export const registerService = async (userData: RegisterInput) => {
  // call create user function from auth.repository.ts
  const newUser = await createUser(userData);
  // create access token and refresh token
  const accessToken = await generateToken(newUser.id, newUser.role, "access");
  return { newUser, accessToken };
};

export const loginService = async (loginData: LoginInput) => {
  // Find the user by email
  const user = await findUserByEmail(loginData.email);
  if (!user) {
    throw new Error("User not found");
  }

  // Check if the provided password matches the stored password
  if (user.authAccounts?.password !== loginData.password) {
    throw new Error("Invalid password");
  }

  // Generate access token
  const accessToken = await generateToken(user.id, user.role, "access");

  return { user, accessToken };
};
