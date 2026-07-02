import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";

const UserModel = {
  findByEmail: async (email) => {
    const r = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    return r.rows[0] || null;
  },
  findById: async (id) => {
    const r = await pool.query(
      "SELECT id,name,email,phone,role,is_active,created_at FROM users WHERE id=$1",
      [id],
    );
    return r.rows[0] || null;
  },
  create: async ({ name, email, password, phone }) => {
    const hash = await bcrypt.hash(password, 10);
    const r = await pool.query(
      "INSERT INTO users (name,email,password,phone) VALUES ($1,$2,$3,$4) RETURNING id,name,email,role",
      [name, email, hash, phone || null],
    );
    return r.rows[0];
  },
  validatePassword: (plain, hash) => bcrypt.compare(plain, hash),
  getAll: async () => {
    const r = await pool.query(`
      SELECT u.id,u.name,u.email,u.phone,u.role,u.is_active,u.created_at,
             COUNT(DISTINCT p.id) AS property_count,
             COUNT(DISTINCT i.id) AS inquiry_count
      FROM users u
      LEFT JOIN properties p ON p.owner_id=u.id
      LEFT JOIN inquiries  i ON i.sender_id=u.id
      GROUP BY u.id ORDER BY u.created_at DESC
    `);
    return r.rows;
  },
  toggleStatus: async (id) => {
    const r = await pool.query(
      "UPDATE users SET is_active=NOT is_active WHERE id=$1 RETURNING id,name,is_active",
      [id],
    );
    return r.rows[0];
  },
  delete: async (id) => pool.query("DELETE FROM users WHERE id=$1", [id]),
};

export default UserModel;
