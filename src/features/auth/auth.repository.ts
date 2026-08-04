import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import {
  authAccountsTable,
  refreshTokensTable,
  usersTable,
} from "../../db/schema.ts";
import { userResponseSchema, type RegisterInput } from "./auth.schema.ts";
import { hashRefreshToken, hashText } from "../../utils/utils.ts";

export const createUser = async (userData: RegisterInput) => {
  // insert data into the users table
  // insert data into the auth_accounts table
  let newUser;
  await db.transaction(async (tx) => {
    const user = await tx
      .insert(usersTable)
      .values({
        name: userData.name,
        email: userData.email,
      })
      .returning();

    const hashedPassword = await hashText(userData.password);

    await tx.insert(authAccountsTable).values({
      userId: user[0].id,
      username: userData.username,
      password: hashedPassword,
      provider: userData.provider,
      providerAccountId: userData.email,
    });
    newUser = user[0];
  });
  return userResponseSchema.parse(newUser);
};

// find user by email
export const findUserByEmail = async (email: string) => {
  const user = await db.query.usersTable.findFirst({
    with: {
      authAccounts: {
        columns: {
          password: true,
          provider: true,
        },
      },
    },
    where: {
      email,
    },
  });
  return user;
};

export const findValidRefreshToken = async (token: string) => {
  const hashedToken = hashRefreshToken(token);
  const refreshToken = await db.query.refreshTokensTable.findFirst({
    where: {
      tokenHash: hashedToken,
      revokedAt: {
        isNull: true,
      },
      expiresAt: {
        gte: new Date(),
      },
    },
  });
  console.log("Found refresh token:", refreshToken);
  return refreshToken;
};

export const revokeRefreshToken = async (token: string) => {
  const hashedToken = hashRefreshToken(token);
  await db
    .update(refreshTokensTable)
    .set({ revokedAt: new Date() })
    .where(eq(refreshTokensTable.tokenHash, hashedToken));
};

export const saveRefreshToken = async (
  userId: string,
  refreshToken: string,
) => {
  const hashedRefreshToken = hashRefreshToken(refreshToken);
  await db.insert(refreshTokensTable).values({
    userId,
    tokenHash: hashedRefreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    deviceName: "Unknown Device",
  });
};
