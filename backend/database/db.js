const Database = require('better-sqlite3'), path = require('path'), fs = require('fs');
const file = path.resolve(process.env.DB_PATH || path.join(__dirname, 'svl.db'));
fs.mkdirSync(path.dirname(file), { recursive: true });
const db = new Database(file);
db.pragma('journal_mode = WAL');
// If you migrate the old Flask DB, point DB_PATH at a COPY of it and adjust this table/columns to match.
db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
  company TEXT, product TEXT NOT NULL, quantity TEXT, message TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
module.exports = db;
