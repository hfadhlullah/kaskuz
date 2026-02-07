import { pool } from "./src/lib/raw-db"

async function benchmark() {
  console.log("🚀 Starting Performance Benchmark (Singleton Raw Pool)...")
  
  const start = performance.now()
  const res = await pool.query('SELECT * FROM "Thread" LIMIT 20;')
  const end = performance.now()
  
  console.log(`✅ Success! Fetched ${res.rowCount} threads.`)
  console.log(`⏱️  Database Query Time: ${(end - start).toFixed(2)}ms`)
  
  if (end - start > 500) {
    console.warn("⚠️  Warning: Query is still slow (> 500ms).")
  } else {
    console.log("✨ Performance is within acceptable limits.")
  }
}

benchmark().catch(console.error).finally(() => process.exit())
