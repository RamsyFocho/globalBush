// lib/db.ts
// import mysql from "mysql2/promise";

// const pool = mysql.createPool({
//   host: process.env.MYSQL_HOST,
//   user: process.env.MYSQL_USER,
//   password: process.env.MYSQL_PASSWORD,
//   database: process.env.MYSQL_DATABASE,
// });

// export default pool;

import mysql from 'mysql2/promise'

// Add proper type for pool configuration
interface PoolConfig extends mysql.PoolOptions {
  host?: string
  user?: string
  password?: string
  database?: string
}

const poolConfig: PoolConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'bitsval_bal',
  password: process.env.MYSQL_PASSWORD || 'bitsvalley123',
  database: process.env.MYSQL_DATABASE || 'globalbush',

  // Recommended production settings
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000, // 10 seconds
  idleTimeout: 60000, // 60 seconds
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  port: Number(process.env.MYSQL_PORT) || 3306,
}

// Create the pool
const pool = mysql.createPool(poolConfig)

// //Test connection on startup (optional)
// ;(async () => {
//   try {
//     const connection = await pool.getConnection()
//     console.log('Successfully connected to MySQL database')
//     connection.release()
//   } catch (error) {
//     console.error('Database connection failed:', error)
//     process.exit(1) // Exit if DB connection fails
//   }
// })()

//Graceful shutdown handler
process.on('SIGINT', async () => {
  try {
    await pool.end()
    console.log('MySQL pool closed')
    process.exit(0)
  } catch (error) {
    console.error('Error closing MySQL pool:', error)
    process.exit(1)
  }
})

export default pool
