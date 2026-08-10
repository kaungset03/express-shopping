// Global schema and types for the application

import { z } from "zod";

// schema for id params
const idParamSchema = z.object({
  id: z.uuidv4("Invalid UUID format"),
});

type IdParam = z.infer<typeof idParamSchema>;

// schema for pagination query params
const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

type PaginationQuery = z.infer<typeof paginationQuerySchema>;

export {
  idParamSchema,
  type IdParam,
  paginationQuerySchema,
  type PaginationQuery,
};
