import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import {
  authAccountsTable,
  refreshTokensTable,
  usersTable,
} from "../../db/schema.ts";
import { userResponseSchema, type RegisterInput } from "./auth.schema.ts";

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

    await tx.insert(authAccountsTable).values({
      userId: user[0].id,
      password: userData.password, // hash here before saving in production
      provider: "email",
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

export const saveRefreshToken = async (
  userId: string,
  refreshToken: string,
) => {
  await db.insert(refreshTokensTable).values({
    userId,
    tokenHash: refreshToken, // hash here before saving in production
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // expires in 7 days
    deviceName: "Unknown Device", // You can replace this with actual device info if available
  });
};
