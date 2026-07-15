// Global schema and types for the application

import { z } from "zod";

// schema for id params
const idParamSchema = z.object({
  id: z.uuidv4("Invalid UUID format"),
});

type IdParam = z.infer<typeof idParamSchema>;

export { idParamSchema, type IdParam };
