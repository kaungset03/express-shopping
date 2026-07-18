import { z } from "zod";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/zod";
import { productsTable } from "../../db/schema.ts";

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
    description: z.string().optional(),
    unitPrice: z.number().min(0, "Price must be a positive number"),
    stock: z.number().min(0, "Stock must be a positive number"),
    visible: z.number().optional(),
    categoryId: z.uuid("Category ID must be a valid UUID"),
    tags: z.array(z.string()).optional(),
  });
// create product form type
export type CreateProductInput = z.infer<typeof createProductInput>;

const productUpdateSchema = createUpdateSchema(productsTable);
export const updateProductInput = productUpdateSchema
  .omit({
    id: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    name: z.string().min(1, "Name is required").optional(),
    description: z.string().optional(),
    unitPrice: z.number().min(0, "Price must be a positive number").optional(),
    stock: z.number().min(0, "Stock must be a positive number").optional(),
    visible: z.number().optional(),
    categoryId: z.uuid("Category ID must be a valid UUID").optional(),
    tags: z.array(z.string()).optional(),
  });
// update product form type
export type UpdateProductInput = z.infer<typeof updateProductInput>;

// product select schema
export const productSelectResponse = createSelectSchema(productsTable).extend({
  category: z.object({
    name: z.string(),
  }),
  productTags: z.array(
    z.object({
      tag: z.object({
        id: z.string(),
        name: z.string(),
      }),
    }),
  ),
});

// product select type
export type ProductSelectResponse = z.infer<typeof productSelectResponse>;
