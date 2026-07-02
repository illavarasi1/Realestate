import { body, validationResult } from 'express-validator';


const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  next();
};

export const validateProperty = [
  body('title').trim().notEmpty().withMessage('Title required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('city').trim().notEmpty().withMessage('City required'),
  body('property_type').isIn(['Apartment','Villa','House','Plot','Commercial','PG']).withMessage('Invalid property type'),
  body('bedrooms').optional().isInt({ min: 0 }).withMessage('Bedrooms must be ≥ 0'),
  body('bathrooms').optional().isInt({ min: 0 }).withMessage('Bathrooms must be ≥ 0'),
  body('area').optional().isFloat({ gt: 0 }).withMessage('Area must be positive'),
  handleValidation,
];


