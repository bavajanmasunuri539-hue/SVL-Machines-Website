const r = require('express').Router(), bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken');
r.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const ok = typeof username === 'string' && typeof password === 'string' &&
    username === (process.env.ADMIN_USERNAME || 'admin') &&
    bcrypt.compareSync(password, process.env.ADMIN_PASSWORD_HASH);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ token: jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' }) });
});
module.exports = r;
