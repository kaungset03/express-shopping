import type { LoginInput, RegisterInput } from "./auth.schema.ts";
import {
  createUser,
  findUserByEmail,
  revokeRefreshToken,
  saveRefreshToken,
} from "./auth.repository.ts";
import {
  compareHashedText,
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/utils.ts";
import { AppError } from "../../types/AppError.ts";

export const registerService = async (userData: RegisterInput) => {
  const existingUser = await findUserByEmail(userData.email);
  if (existingUser) {
    throw new AppError("User already exists!", 400);
  }
  try {
    const newUser = await createUser(userData);
    // create access token and refresh token
    const accessToken = await generateAccessToken(newUser.id, newUser.role);
    const refreshToken = await generateRefreshTokenService(
      newUser.id,
      newUser.role,
    );
    return { newUser, accessToken, refreshToken };
  } catch (error) {
    throw new AppError("Failed to register user", 500);
  }
};

export const loginService = async (loginData: LoginInput) => {
  // Find the user by email
  const user = await findUserByEmail(loginData.email);
  if (!user) {
    throw new AppError("User does not exist!", 400);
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
  const refreshToken = await generateRefreshTokenService(user.id, user.role);
  return { user, accessToken, refreshToken };
};

export const logoutService = async (token?: string) => {
  // Revoke the current refresh token from the database or cache
  if (token) {
    await revokeRefreshToken(token);
  }
};

const generateRefreshTokenService = async (
  userId: string,
  userRole: string,
) => {
  const refreshToken = await generateRefreshToken(userId, userRole);
  await saveRefreshToken(userId, refreshToken);
  return refreshToken;
};
