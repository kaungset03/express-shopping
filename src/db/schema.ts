import {
  integer,
  pgEnum,
  pgSequence,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  boolean,
} from "drizzle-orm/pg-core";

export const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const rolesEnum = pgEnum("roles", ["customer", "admin", "editor"]);
export const usersTable = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  role: rolesEnum("role").default("customer").notNull(),
  ...timestamps,
});

export const providersEnum = pgEnum("providers", [
  "google",
  "facebook",
  "email",
]);
export const authAccountsTable = pgTable("auth_accounts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .references(() => usersTable.id)
    .notNull(),
  username: varchar("username", { length: 255 }),
  password: varchar("password", { length: 255 }),
  provider: providersEnum("provider").notNull(),
  providerAccountId: varchar("provider_account_id", {
    length: 255,
  }).notNull(),
  ...timestamps,
});

export const refreshTokensTable = pgTable("refresh_tokens", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .references(() => usersTable.id)
    .notNull(),
  tokenHash: varchar("token_hash", { length: 255 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  deviceName: varchar("device_name", { length: 255 }),
  ...timestamps,
});

export const categoriesTable = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  ...timestamps,
});

export const tagsTable = pgTable("tags", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  ...timestamps,
});

export const productsTable = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  unitPrice: integer("unit_price").notNull(),
  stock: integer("stock").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
  categoryId: uuid("category_id")
    .references(() => categoriesTable.id)
    .notNull(),
  ...timestamps,
});

export const productTagsTable = pgTable("product_tags", {
  productId: uuid("product_id")
    .references(() => productsTable.id)
    .notNull(),
  tagId: uuid("tag_id")
    .references(() => tagsTable.id)
    .notNull(),
  ...timestamps,
});

export const orderNumberSequence = pgSequence("order_number", {
  startWith: 1,
  increment: 1,
});

export const orderStatusesEnum = pgEnum("order_statuses", [
  "pending",
  "processing",
  "delivered",
]);
export const ordersTable = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderNumber: varchar("order_number", { length: 255 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 20 }).notNull(),
  customerAddress: varchar("customer_address", { length: 255 }).notNull(),
  totalAmount: integer("total_amount").notNull(),
  status: orderStatusesEnum("status").notNull(),
  userId: uuid("user_id")
    .references(() => usersTable.id)
    .notNull(),
  ...timestamps,
});

export const orderItemsTable = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id")
    .references(() => ordersTable.id)
    .notNull(),
  productId: uuid("product_id")
    .references(() => productsTable.id)
    .notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: integer("unit_price").notNull(),
  subTotal: integer("sub_total").notNull(),
  ...timestamps,
});
