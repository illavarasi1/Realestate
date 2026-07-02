import { pool } from '../config/db.js';

const InquiryModel = {
  checkDuplicate: async (property_id, sender_id) => {
    const r = await pool.query(
      `SELECT id FROM inquiries WHERE property_id=$1 AND sender_id=$2 AND created_at > NOW() - INTERVAL '24 hours'`,
      [property_id, sender_id]
    );
    return r.rows.length > 0;
  },

  create: async ({ property_id, sender_id, owner_id, name, email, phone, message }) => {
    const r = await pool.query(
      'INSERT INTO inquiries (property_id,sender_id,owner_id,name,email,phone,message) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [property_id, sender_id, owner_id, name, email, phone||null, message]
    );
    return r.rows[0];
  },

  getSentByUser: async (sender_id) => {
    const r = await pool.query(`
      SELECT i.*, p.title AS property_title, p.city,
             (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS property_image,
             u.name AS owner_name
      FROM inquiries i JOIN properties p ON p.id=i.property_id JOIN users u ON u.id=i.owner_id
      WHERE i.sender_id=$1 ORDER BY i.created_at DESC
    `, [sender_id]);
    return r.rows;
  },

  getReceivedByOwner: async (owner_id) => {
    const r = await pool.query(`
      SELECT i.*, p.title AS property_title, p.city,
             (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS property_image,
             u.name AS sender_name, u.email AS sender_email
      FROM inquiries i JOIN properties p ON p.id=i.property_id JOIN users u ON u.id=i.sender_id
      WHERE i.owner_id=$1 ORDER BY i.created_at DESC
    `, [owner_id]);
    return r.rows;
  },

  updateStatus: async (id, status) => {
    const r = await pool.query('UPDATE inquiries SET status=$1 WHERE id=$2 RETURNING *', [status, id]);
    return r.rows[0];
  },

  getAll: async () => {
    const r = await pool.query(`
      SELECT i.*, p.title AS property_title, p.city,
             s.name AS sender_name, s.email AS sender_email, s.phone AS sender_phone,
             o.name AS owner_name
      FROM inquiries i
      JOIN properties p ON p.id=i.property_id
      JOIN users s ON s.id=i.sender_id
      JOIN users o ON o.id=i.owner_id
      ORDER BY i.created_at DESC
    `);
    return r.rows;
  },

  findById: async (id) => {
    const r = await pool.query('SELECT * FROM inquiries WHERE id=$1', [id]);
    return r.rows[0] || null;
  },

  delete: async (id) => pool.query('DELETE FROM inquiries WHERE id=$1', [id]),
};

export default InquiryModel;
