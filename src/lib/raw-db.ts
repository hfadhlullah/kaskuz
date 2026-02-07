import { Pool } from "pg"

// Shared pool for all database operations
const globalForPool = globalThis as unknown as {
  pool: Pool | undefined
}

// Create a single, shared pool with reasonable limits
export const pool = globalForPool.pool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5, // Reduced to prevent connection exhaustion
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000, // Increased timeout
})

if (process.env.NODE_ENV !== "production") globalForPool.pool = pool
