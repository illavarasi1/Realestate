import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Real Estate Platform API',
      version: '1.0.0',
      description: 'Full-stack Real Estate API — Next.js + Express.js + PostgreSQL',
    },
    servers: [{ url: 'http://localhost:5000', description: 'Development' }],
    components: {
      securitySchemes: { bearerAuth: { type:'http', scheme:'bearer', bearerFormat:'JWT' } },
    },
  },
  apis: [path.join(__dirname, '../routes/*.js')],
});
export default swaggerSpec;