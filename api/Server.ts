import express from 'express';
import { SecurityMiddleware } from './SecurityMiddleware';

/**
 * CHRONOS API SERVER
 * 
 * TASK:
 * 1. The server is currently unprotected.
 * 2. Integrate the SecurityMiddleware to validate HMAC signatures.
 * 3. Implement the '/ingest' endpoint for high-frequency binary data.
 */

const app = express();
const port = 3001;

// TODO: Apply SecurityMiddleware globally
// app.use(SecurityMiddleware.validate);

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'CHRONOS_ACTIVE', uptime: process.uptime() });
});

/**
 * DATA INGESTION ENDPOINT
 * Currently only accepts JSON. Needs to support the binary protocol.
 */
app.post('/ingest', (req, res) => {
  const data = req.body;
  
  // TODO: Implement binary protocol validation here
  console.log('Received data point:', data);
  
  res.status(202).send('ACCEPTED');
});

app.listen(port, () => {
  console.log(`Chronos API listening at http://localhost:${port}`);
});
