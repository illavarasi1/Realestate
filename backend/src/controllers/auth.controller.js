import UserModel from '../models/user.model.js';
import AuthService from '../services/auth.service.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    if (await UserModel.findByEmail(email))
      return res.status(400).json({ success:false, message:'Email already registered' });
    const user = await UserModel.create({ name, email, password, phone });
    const { accessToken, refreshToken } = AuthService.generateTokens(user);
    await AuthService.saveRefreshToken(user.id, refreshToken);
    res.status(201).json({ success:true, message:'Registered successfully', accessToken, refreshToken, user });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findByEmail(email);
    if (!user || !user.is_active || !(await UserModel.validatePassword(password, user.password)))
      return res.status(401).json({ success:false, message:'Invalid email or password' });
    const { accessToken, refreshToken } = AuthService.generateTokens(user);
    await AuthService.saveRefreshToken(user.id, refreshToken);
    res.json({ success:true, message:'Login successful', accessToken, refreshToken,
      user:{ id:user.id, name:user.name, email:user.email, role:user.role, phone:user.phone } });
  } catch (err) { next(err); }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken: token } = req.body;
    if (!token) return res.status(400).json({ success:false, message:'Refresh token required' });
    const decoded = await AuthService.verifyRefreshToken(token);
    if (!decoded) return res.status(401).json({ success:false, message:'Invalid or expired refresh token' });
    const user = await UserModel.findById(decoded.id);
    await AuthService.deleteRefreshToken(token);
    const tokens = AuthService.generateTokens(user);
    await AuthService.saveRefreshToken(user.id, tokens.refreshToken);
    res.json({ success:true, ...tokens });
  } catch (err) { next(err); }
};

export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) await AuthService.deleteRefreshToken(refreshToken);
    res.json({ success:true, message:'Logged out' });
  } catch (err) { next(err); }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user.id);
    res.json({ success:true, user });
  } catch (err) { next(err); }
};

