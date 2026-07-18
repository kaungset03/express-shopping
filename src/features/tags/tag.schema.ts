import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/zod";
import { tagsTable } from "../../db/schema.ts";
import { z } from "zod";

const tagInsertSchema = createInsertSchema(tagsTable);

export const createTagInput = tagInsertSchema
  .omit({
    id: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    name: z.string().min(1, "Name is required"),
  });

export type CreateTagInput = z.infer<typeof createTagInput>;

const tagUpdateSchema = createUpdateSchema(tagsTable);

export const updateTagInput = tagUpdateSchema
  .omit({
    id: true,
    created_at: true,
    updated_at: true,
  })
  .extend({
    name: z.string().min(1, "Name is required"),
  });

export type UpdateTagInput = z.infer<typeof updateTagInput>;

export const tagSelectResponse = createSelectSchema(tagsTable);

export type TagSelectResponse = z.infer<typeof tagSelectResponse>;
