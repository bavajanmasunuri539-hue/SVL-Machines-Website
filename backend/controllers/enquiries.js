const db = require('../database/db');
const STATUSES = ['new', 'contacted', 'quoted', 'closed'];
const s = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
function validate(b) {
  const d = { name: s(b.name, 100), email: s(b.email, 150), phone: s(b.phone, 25), company: s(b.company, 150),
    product: s(b.product, 200), quantity: s(b.quantity, 50), message: s(b.message, 2000) };
  const e = {};
  if (d.name.length < 2) e.name = 'Full name is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Valid email is required';
  if (!/^[+\d][\d\s()-]{6,19}$/.test(d.phone)) e.phone = 'Valid phone number is required';
  if (d.product.length < 2) e.product = 'Tell us which machine or product you need';
  return { d, e };
}
exports.create = (req, res) => {
  const { d, e } = validate(req.body || {});
  if (Object.keys(e).length) return res.status(400).json({ error: 'Validation failed', fields: e });
  const r = db.prepare(`INSERT INTO enquiries (name,email,phone,company,product,quantity,message)
    VALUES (@name,@email,@phone,@company,@product,@quantity,@message)`).run(d);
  res.status(201).json({ id: r.lastInsertRowid, message: 'Enquiry received' });
};
exports.list = (req, res) => {
  const { q, from, to } = req.query, w = [], p = {};
  if (q) { w.push('(name LIKE @q OR email LIKE @q OR phone LIKE @q OR company LIKE @q OR product LIKE @q)'); p.q = `%${s(q, 100)}%`; }
  if (from && /^\d{4}-\d{2}-\d{2}$/.test(from)) { w.push('date(created_at) >= @from'); p.from = from; }
  if (to && /^\d{4}-\d{2}-\d{2}$/.test(to)) { w.push('date(created_at) <= @to'); p.to = to; }
  res.json(db.prepare(`SELECT * FROM enquiries ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY id DESC`).all(p));
};
exports.get = (req, res) => {
  const r = db.prepare('SELECT * FROM enquiries WHERE id=?').get(req.params.id);
  r ? res.json(r) : res.status(404).json({ error: 'Not found' });
};
exports.update = (req, res) => {
  const st = req.body && req.body.status;
  if (!STATUSES.includes(st)) return res.status(400).json({ error: 'Invalid status' });
  const r = db.prepare('UPDATE enquiries SET status=? WHERE id=?').run(st, req.params.id);
  r.changes ? res.json({ id: +req.params.id, status: st }) : res.status(404).json({ error: 'Not found' });
};
exports.remove = (req, res) => {
  const r = db.prepare('DELETE FROM enquiries WHERE id=?').run(req.params.id);
  r.changes ? res.json({ deleted: true }) : res.status(404).json({ error: 'Not found' });
};
