import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Supabase cloud server එකට connect වෙන්න අවශ්‍යයි
  },
});

export default pool;