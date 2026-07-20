import { createInsertSchema } from "drizzle-orm/zod";
import { ordersTable } from "../../db/schema.ts";
import { z } from "zod";
const baseInsertSchema = createInsertSchema(ordersTable);

export const createOrderInput = baseInsertSchema
  .omit({
    id: true,
    orderNumber: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    customerName: z.string().min(1, "Customer name is required"),
    customerPhone: z.string().min(1, "Customer phone is required"),
    customerAddress: z.string().min(1, "Customer address is required"),
    products: z
      .object({
        productId: z.uuid("Invalid product ID"),
        unitPrice: z.number().int().min(1, "Unit price must be at least 1"),
        quantity: z.number().int().min(1, "Quantity must be at least 1"),
      })
      .array()
      .min(1, "At least one product is required"),
    status: z.enum(["pending", "processing", "delivered"]).default("pending"),
  });

export type CreateOrderInput = typeof createOrderInput;
