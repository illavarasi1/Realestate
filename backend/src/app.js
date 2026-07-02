import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { fileURLToPath } from 'url';

import swaggerSpec from './swagger/swagger.js';
import errorMiddleware from './middleware/error.middleware.js';

import authRoutes from './routes/auth.routes.js';
import propertyRoutes from './routes/property.routes.js';
import inquiryRoutes from './routes/inquiry.routes.js';
import adminRoutes from './routes/admin.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy:'cross-origin' } }));
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials:true }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'Real Estate API Docs',
  swaggerOptions: { persistAuthorization: true },
}));

app.use('/api/auth',       authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/inquiries',  inquiryRoutes);
app.use('/api/admin',      adminRoutes);

app.get('/api/health', (req, res) => res.json({ status:'OK', docs:'http://localhost:5000/api-docs' }));

app.use((req, res) => res.status(404).json({ success:false, message:`${req.method} ${req.path} not found` }));

app.use(errorMiddleware);

export default app;
