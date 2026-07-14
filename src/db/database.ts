import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "../config/env.ts";

const pool = new Pool({
  connectionString: env.DATABASE_URL,
});
const db = drizzle({ client: pool });

export { db };
