require('dotenv').config();
const express = require('express'), helmet = require('helmet'), cors = require('cors');
const rateLimit = require('express-rate-limit'), path = require('path');
if (!process.env.JWT_SECRET || !process.env.ADMIN_PASSWORD_HASH) {
  console.error('JWT_SECRET and ADMIN_PASSWORD_HASH must be set (see .env.example)'); process.exit(1);
}
const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.use(express.json({ limit: '50kb' }));
app.use('/api/admin/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }));
app.post('/api/enquiries', rateLimit({ windowMs: 60 * 60 * 1000, max: 30 }));
app.use('/api/enquiries', require('./routes/enquiries'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
const dist = path.join(__dirname, '../frontend/dist');
app.use(express.static(dist));
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.type === 'entity.parse.failed' ? 400 : 500).json({ error: 'Request could not be processed' });
});
app.listen(process.env.PORT || 5000, () => console.log('SVL Machines running'));
