import rateLimit from 'express-rate-limit';

//  spam prevention
export const inquiryLimiter = rateLimit({
  windowMs: 60 * 1000, max: 5,
  message: { success: false, message: 'Too many requests. Max 5 per minute.' },
});

// 10 auth attempts per 15 min
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  message: { success: false, message: 'Too many attempts. Try again in 15 minutes.' },
});

// General API limiter
export const generalLimiter = rateLimit({
  windowMs: 60 * 1000, max: 100,
  message: { success: false, message: 'Too many requests.' },
});

