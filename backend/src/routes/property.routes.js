import express from 'express';
import {
  getProperties, getMyProperties, getPropertyById, getSimilarProperties,
  createProperty, updateProperty, deleteProperty,
} from '../controllers/property.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import upload from '../middleware/upload.middleware.js';
import { validateProperty } from '../validators/property.validator.js';

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Properties
 *   description: Property listing CRUD + Search + Pagination
 */

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties with search, filter, sort, pagination
 *     tags: [Properties]
 *     parameters:
 *       - { in: query, name: city,         schema: { type: string },  description: "Search by city or location" }
 *       - { in: query, name: type,         schema: { type: string, enum: [Apartment,Villa,House,Plot,Commercial,PG] } }
 *       - { in: query, name: listing_type, schema: { type: string, enum: [sale,rent] } }
 *       - { in: query, name: minPrice,     schema: { type: number } }
 *       - { in: query, name: maxPrice,     schema: { type: number } }
 *       - { in: query, name: bedrooms,     schema: { type: integer } }
 *       - { in: query, name: sort,         schema: { type: string, enum: [newest,oldest,price_asc,price_desc] } }
 *       - { in: query, name: page,         schema: { type: integer, default: 1 } }
 *       - { in: query, name: limit,        schema: { type: integer, default: 10 } }
 *     responses:
 *       200: { description: Paginated list of properties }
 */
router.get('/',            getProperties);
router.get('/my',          verifyToken, getMyProperties);
router.get('/:id',        getPropertyById);
router.get('/:id/similar', getSimilarProperties);

/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Create property listing (Auth required)
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 */
router.post('/',   verifyToken, upload.array('images', 10), validateProperty, createProperty);
router.put('/:id', verifyToken, upload.array('images', 10), updateProperty);
router.delete('/:id', verifyToken, deleteProperty);

export default router;
