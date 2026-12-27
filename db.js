import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
    connectionString : process.env.DATABASE_URL,
      max: 10,                        // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,       // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000,
})

// for error 
pool.on('error',(err) => {
    console.error('Unexpected error on idle client',err);
    process.exit(-1);
})