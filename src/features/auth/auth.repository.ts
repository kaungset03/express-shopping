import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import { authAccountsTable, usersTable } from "../../db/schema.ts";
import { userResponseSchema, type RegisterInput } from "./auth.schema.ts";
import { hashText } from "../../utils/utils.ts";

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
      password: hashedPassword,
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
