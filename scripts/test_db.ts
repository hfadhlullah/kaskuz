import { Pool } from "pg"

async function testConnection() {
  console.log("🔍 Testing database connection...")
  const pool = new Pool({ 
    connectionString: "postgres://postgres:postgres@127.0.0.1:51214/template1?sslmode=disable",
    connectionTimeoutMillis: 5000
  })
  
  try {
    const start = performance.now()
    const res = await pool.query("SELECT 1 as test")
    const end = performance.now()
    console.log(`✅ Connection successful in ${(end - start).toFixed(2)}ms`)
    console.log("Result:", res.rows)
    
    // Test community count
    const commRes = await pool.query('SELECT COUNT(*) FROM "Community"')
    console.log("Communities:", commRes.rows[0].count)
    
    // Test user count  
    const userRes = await pool.query('SELECT COUNT(*) FROM "User"')
    console.log("Users:", userRes.rows[0].count)
    
    // Test thread count
    const threadRes = await pool.query('SELECT COUNT(*) FROM "Thread"')
    console.log("Threads:", threadRes.rows[0].count)
    
  } catch (e) {
    console.error("❌ Connection failed:", e)
  } finally {
    await pool.end()
    process.exit(0)
  }
}

testConnection()
