require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.use(express.json({ limit: '50kb' }));

app.post('/api/enquiries', rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 30
}));

app.use('/api/enquiries', require('./routes/enquiries'));

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const dist = path.join(__dirname, '../frontend/dist');

app.use(express.static(dist));

app.get('*', (req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.type === 'entity.parse.failed' ? 400 : 500)
    .json({ error: 'Request could not be processed' });
});

app.listen(process.env.PORT || 5000, () => {
  console.log('SVL Machines running');
});
