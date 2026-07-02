import jwt from 'jsonwebtoken';
import jwtConfig from '../config/jwt.js';

export const verifyToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer '))
    return res.status(401).json({ success: false, message: 'Access token required' });
  try {
    req.user = jwt.verify(auth.split(' ')[1], jwtConfig.secret);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

export const verifyAdmin = (req, res, next) =>
  verifyToken(req, res, () => {
    if (req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Admin access required' });
    next();
  });

export const optionalAuth = (req, res, next) => {
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) {
    try { req.user = jwt.verify(auth.split(' ')[1], jwtConfig.secret); } catch {}
  }
  next();
};


