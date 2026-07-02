import jwt from 'jsonwebtoken';
import jwtConfig from '../config/jwt.js';
import { pool } from '../config/db.js';

const AuthService = {
  generateTokens: (user) => ({
    accessToken:  jwt.sign({ id:user.id, email:user.email, role:user.role, name:user.name }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn }),
    refreshToken: jwt.sign({ id:user.id }, jwtConfig.refreshSecret, { expiresIn: jwtConfig.refreshExpiresIn }),
  }),

  saveRefreshToken: async (user_id, token) => {
    const expiresAt = new Date(Date.now() + 7*24*60*60*1000);
    await pool.query('INSERT INTO refresh_tokens (user_id,token,expires_at) VALUES ($1,$2,$3)', [user_id, token, expiresAt]);
  },

  deleteRefreshToken: async (token) => pool.query('DELETE FROM refresh_tokens WHERE token=$1', [token]),

  verifyRefreshToken: async (token) => {
    const r = await pool.query('SELECT * FROM refresh_tokens WHERE token=$1 AND expires_at>NOW()', [token]);
    if (!r.rows[0]) return null;
    try { return jwt.verify(token, jwtConfig.refreshSecret); } catch { return null; }
  },
};

export default AuthService;
