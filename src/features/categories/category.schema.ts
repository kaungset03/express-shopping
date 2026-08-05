import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { categoriesTable } from "../../db/schema.ts";
import { z } from "zod";

const categoryInsertSchema = createInsertSchema(categoriesTable);
// create category form schema
export const createCategoryInput = categoryInsertSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    name: z.string("Name is required").min(1, "Name is required"),
  });
// create category form type
export type CreateCategoryInput = z.infer<typeof createCategoryInput>;

// category select schema
export const categorySelectResponse = createSelectSchema(categoriesTable);
// category select type
export type CategorySelectResponse = z.infer<typeof categorySelectResponse>;
