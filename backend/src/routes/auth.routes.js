import express from 'express';
import { register, login, refresh, logout, getMe } from '../controllers/auth.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validateRegister, validateLogin } from '../validators/auth.validator.js';

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Register, Login, Token Management
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:     { type: string, example: "Ravi Kumar" }
 *               email:    { type: string, example: "ravi@example.com" }
 *               password: { type: string, minLength: 6, example: "Test@123" }
 *               phone:    { type: string, example: "9876543210" }
 *     responses:
 *       201: { description: Registered successfully }
 *       400: { description: Email already registered }
 */
router.post('/register', authLimiter, validateRegister, register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login and get JWT tokens
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:    { type: string, example: "admin@realestate.com" }
 *               password: { type: string, example: "Admin@123" }
 *     responses:
 *       200: { description: Login successful, returns accessToken + refreshToken }
 *       401: { description: Invalid credentials }
 */
router.post('/login',   authLimiter, validateLogin,    login);
router.post('/refresh', refresh);
router.post('/logout',  logout);
router.get('/me',       verifyToken, getMe);

export default router;
