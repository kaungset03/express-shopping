import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";

// Users
import { usersTable } from "../db/schema.ts";
const userSelectSchema = createSelectSchema(usersTable);
const userInsertSchema = createInsertSchema(usersTable);

// Auth Accounts
import { authAccountsTable } from "../db/schema.ts";
const authAccountSelectSchema = createSelectSchema(authAccountsTable);
const authAccountInsertSchema = createInsertSchema(authAccountsTable);

// Categories
import { categoriesTable } from "../db/schema.ts";

const categorySelectSchema = createSelectSchema(categoriesTable);
const categoryInsertSchema = createInsertSchema(categoriesTable);

// Tags
import { tagsTable } from "../db/schema.ts";

const tagSelectSchema = createSelectSchema(tagsTable);
const tagInsertSchema = createInsertSchema(tagsTable);

// Products
import { productsTable } from "../db/schema.ts";

const productSelectSchema = createSelectSchema(productsTable);
const productInsertSchema = createInsertSchema(productsTable);

// Orders
import { ordersTable } from "../db/schema.ts";

const orderSelectSchema = createSelectSchema(ordersTable);
const orderInsertSchema = createInsertSchema(ordersTable);

// Order Items
import { orderItemsTable } from "../db/schema.ts";

const orderItemSelectSchema = createSelectSchema(orderItemsTable);
const orderItemInsertSchema = createInsertSchema(orderItemsTable);

export {
  userSelectSchema,
  userInsertSchema,
  authAccountSelectSchema,
  authAccountInsertSchema,
  categorySelectSchema,
  categoryInsertSchema,
  tagSelectSchema,
  tagInsertSchema,
  productSelectSchema,
  productInsertSchema,
  orderSelectSchema,
  orderInsertSchema,
  orderItemSelectSchema,
  orderItemInsertSchema,
};
