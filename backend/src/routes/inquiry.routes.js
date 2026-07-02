import express from 'express';
import {
  createInquiry, getMySentInquiries, getReceivedInquiries,
  updateInquiryStatus, getAllInquiries, deleteInquiry,
} from '../controllers/inquiry.controller.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.middleware.js';
import { inquiryLimiter } from '../middleware/rateLimiter.js';
import { validateInquiry } from '../validators/inquiry.validator.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Inquiries
 *   description: Inquiry management with duplicate + spam protection
 */

/**
 * @swagger
 * /api/inquiries:
 *   post:
 *     summary: Send inquiry to property owner
 *     tags: [Inquiries]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [property_id, name, email, message]
 *             properties:
 *               property_id: { type: integer }
 *               name:        { type: string }
 *               email:       { type: string }
 *               phone:       { type: string }
 *               message:     { type: string, maxLength: 5000 }
 *     responses:
 *       201: { description: Inquiry sent }
 *       409: { description: Duplicate inquiry within 24 hours }
 *       429: { description: Rate limited – max 5/min }
 */
router.post('/',             verifyToken, inquiryLimiter, validateInquiry, createInquiry);
router.get('/my',            verifyToken, getMySentInquiries);
router.get('/received',      verifyToken, getReceivedInquiries);
router.patch('/:id/status',  verifyToken, updateInquiryStatus);
router.get('/all',           verifyAdmin, getAllInquiries);
router.delete('/:id',        verifyAdmin, deleteInquiry);

export default router;
