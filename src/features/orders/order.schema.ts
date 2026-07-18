import { createInsertSchema } from "drizzle-orm/zod";
import { ordersTable } from "../../db/schema.ts";

const baseInsertSchema = createInsertSchema(ordersTable);

export const createOrderInput = baseInsertSchema
  .omit({
    id: true,
    orderNumber: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    customerName: baseInsertSchema.shape.customerName.min(
      1,
      "Customer name is required",
    ),
    customerPhone: baseInsertSchema.shape.customerPhone.min(
      1,
      "Customer phone is required",
    ),
    customerAddress: baseInsertSchema.shape.customerAddress.min(
      1,
      "Customer address is required",
    ),
  });

export type CreateOrderInput = typeof createOrderInput;
