import { body, validationResult } from 'express-validator';

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  next();
};

export const validateInquiry = [
  body('property_id').isInt({ gt: 0 }).withMessage('Valid property ID required'),
  body('name').trim().notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('message')
    .trim().notEmpty().withMessage('Message required')
    .isLength({ max: 5000 }).withMessage('Message max 5000 characters')
    .not().matches(/<script/i).withMessage('Invalid message content'),
  handleValidation,
];


