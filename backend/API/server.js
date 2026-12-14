import app from './src/app.js';
import { initDatabase } from './src/config/database.js';
import env from './src/config/env.js';

let server;

async function startServer() {
 try {
   if (process.env.NODE_ENV !== 'test') {
     await initDatabase();
   }

   server = app.listen(env.PORT, () => {
     console.log(`API running on port ${env.PORT}`);
   });
 } catch (error) {
   console.error('Failed to start server:', error);
   process.exit(1);
 }
}

function shutdown(signal) {
 console.log(`Received ${signal}. Closing server...`);
 if (server) {
   server.close(() => process.exit(0));
   return;
 }
 process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

if (process.env.NODE_ENV !== 'test') {
 startServer();
}

export default server;