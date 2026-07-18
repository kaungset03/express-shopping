import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/zod";
import { productsTable } from "../../db/schema.ts";
import { z } from "zod";

const productInsertSchema = createInsertSchema(productsTable);
// create product form schema
export const createProductInput = productInsertSchema
  .omit({
    id: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    name: z.string().min(1, "Name is required"),
    price: z.number().min(0, "Price must be a positive number"),
    stock: z.number().min(0, "Stock must be a positive number"),
    tags: z.array(z.string()).optional(),
  });
// create product form type
export type CreateProductInput = z.infer<typeof createProductInput>;

const productUpdateSchema = createUpdateSchema(productsTable);
export const updateProductInput = productUpdateSchema
  .omit({
    id: true,
  })
  .extend({
    name: z.string().min(1, "Name is required").optional(),
    price: z.number().min(0, "Price must be a positive number").optional(),
    stock: z.number().min(0, "Stock must be a positive number").optional(),
    tags: z.array(z.string()).optional(),
  });
// update product form type
export type UpdateProductInput = z.infer<typeof updateProductInput>;

// product select schema
export const productSelectResponse = createSelectSchema(productsTable);
// product select type
export type ProductSelectResponse = z.infer<typeof productSelectResponse>;
