import app from './app.js';
import { initDB } from './config/db.js';
const PORT         = process.env.PORT || 5000;

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n Server running on http://localhost:${PORT}`);
    console.log(`Swagger docs: http://localhost:${PORT}/api-docs\n`);
  });
}).catch(err => { console.error('Startup failed:', err.message); process.exit(1); });
