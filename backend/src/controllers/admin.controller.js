import UserModel from "../models/user.model.js";
import { pool } from "../config/db.js";

export const getDashboard = async (req, res, next) => {
  try {
    const [users, props, inqs, active, recentProps, recentUsers] =
      await Promise.all([
        pool.query("SELECT COUNT(*) FROM users WHERE role='user'"),
        pool.query("SELECT COUNT(*) FROM properties"),
        pool.query("SELECT COUNT(*) FROM inquiries"),
        pool.query("SELECT COUNT(*) FROM properties WHERE is_active=true"),
        pool.query(`SELECT p.id,p.title,p.price,p.city,p.property_type,u.name AS owner_name,
                  (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS cover_image
                  FROM properties p JOIN users u ON u.id=p.owner_id ORDER BY p.created_at DESC LIMIT 5`),
        pool.query(
          "SELECT id,name,email,created_at FROM users WHERE role='user' ORDER BY created_at DESC LIMIT 5",
        ),
      ]);
    res.json({
      success: true,
      data: {
        totalUsers: +users.rows[0].count,
        totalProperties: +props.rows[0].count,
        totalInquiries: +inqs.rows[0].count,
        activeListings: +active.rows[0].count,
        recentProperties: recentProps.rows,
        recentUsers: recentUsers.rows,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    res.json({ success: true, data: await UserModel.getAll() });
  } catch (err) {
    next(err);
  }
};
export const toggleUser = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await UserModel.toggleStatus(req.params.id),
    });
  } catch (err) {
    next(err);
  }
};
export const deleteUser = async (req, res, next) => {
  try {
    await UserModel.delete(req.params.id);
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    next(err);
  }
};

export const getProperties = async (req, res, next) => {
  try {
    const r = await pool.query(`SELECT p.*, u.name AS owner_name,
      (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS cover_image
      FROM properties p JOIN users u ON u.id=p.owner_id ORDER BY p.created_at DESC`);
    res.json({ success: true, data: r.rows });
  } catch (err) {
    next(err);
  }
};
