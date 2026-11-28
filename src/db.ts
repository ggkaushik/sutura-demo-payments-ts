import { Pool } from "pg";

// Connection settings come from the environment; nothing real is configured in this demo.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
