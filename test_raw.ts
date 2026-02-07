import { Pool } from "pg"

async function testRaw() {
  console.log("🐘 Starting Raw PG Connection Test...")
  const pool = new Pool({ 
    connectionString: process.env.DATABASE_URL,
    max: 1 // Keep it simple
  })
  
  const start = performance.now()
  const res = await pool.query('SELECT current_timestamp;')
  const end = performance.now()
  
  console.log(`✅ Success! DB Time: ${(end - start).toFixed(2)}ms`)
  console.log(`📡 Result: ${res.rows[0].current_timestamp}`)
  
  const queryStart = performance.now()
  const threads = await pool.query('SELECT * FROM "Thread" LIMIT 10;')
  const queryEnd = performance.now()
  
  console.log(`✅ Success! Fetched ${threads.rowCount} threads in ${(queryEnd - queryStart).toFixed(2)}ms`)
  
  await pool.end()
}

testRaw().catch(console.error).finally(() => process.exit())
