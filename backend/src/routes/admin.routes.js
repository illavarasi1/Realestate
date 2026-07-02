import express from 'express';
import { getDashboard, getUsers, toggleUser, deleteUser, getProperties } from '../controllers/admin.controller.js';
import { getAllInquiries, deleteInquiry } from '../controllers/inquiry.controller.js';
import { verifyAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/dashboard',          verifyAdmin, getDashboard);
router.get('/users',              verifyAdmin, getUsers);
router.patch('/users/:id/toggle', verifyAdmin, toggleUser);
router.delete('/users/:id',       verifyAdmin, deleteUser);
router.get('/properties',         verifyAdmin, getProperties);
router.get('/inquiries',          verifyAdmin, getAllInquiries);
router.delete('/inquiries/:id',   verifyAdmin, deleteInquiry);

export default router;
