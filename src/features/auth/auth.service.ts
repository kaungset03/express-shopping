import type { LoginInput, RegisterInput } from "./auth.schema.ts";
import { createUser, findUserByEmail } from "./auth.repository.ts";
import {
  compareHashedText,
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/utils.ts";
import { AppError } from "../../types/AppError.ts";

export const registerService = async (userData: RegisterInput) => {
  // call create user function from auth.repository.ts
  const newUser = await createUser(userData);
  // create access token and refresh token
  const accessToken = await generateAccessToken(newUser.id, newUser.role);
  const refreshToken = await generateRefreshToken(newUser.id, newUser.role);
  return { newUser, accessToken, refreshToken };
};

export const loginService = async (loginData: LoginInput) => {
  // Find the user by email
  const user = await findUserByEmail(loginData.email);
  if (!user) {
    throw new Error("User does not exist!");
  }

  // Check if the provided password matches the stored password
  if (user.authAccounts && user.authAccounts.password) {
    const isPasswordValid = await compareHashedText(
      loginData.password,
      user.authAccounts.password,
    );
    if (!isPasswordValid) {
      throw new AppError("Incorrect email or password!", 401);
    }
  } else {
    throw new AppError("Something went wrong in the login process!", 500);
  }

  // Generate access token
  const accessToken = await generateAccessToken(user.id, user.role);
  const refreshToken = await generateRefreshToken(user.id, user.role);
  return { user, accessToken, refreshToken };
};
