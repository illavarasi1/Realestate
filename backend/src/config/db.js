import pg from 'pg';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';


dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const { Pool } = pg;
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const initDB = async () => {
const client = await pool.connect();
  try {
    const schema  = fs.readFileSync(path.join(__dirname, '../../../database/schema.sql'),  'utf8');
    const indexes = fs.readFileSync(path.join(__dirname, '../../../database/indexes.sql'), 'utf8');
    await client.query(schema);
    await client.query(indexes);

    // Seed default admin if not exists
  
    const exists = await client.query("SELECT id FROM users WHERE email=$1", ['admin@realestate.com']);
    if (exists.rows.length === 0) {
      const hash = await bcrypt.hash('Admin@123', 10);
      await client.query(
        "INSERT INTO users (name,email,password,phone,role) VALUES ($1,$2,$3,$4,$5)",
        ['Admin User', 'admin@realestate.com', hash, '9000000001', 'admin']
      );
      console.log('Default admin seeded: admin@realestate.com / Admin@123');
    }
    console.log(' Database Connected & Ready');
  } catch (err) {
    console.error(' DB Error:', err.message);
    throw err;
  } finally {
    client.release();
  }
};


