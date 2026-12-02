import os, re, csv, io, time, sqlite3, smtplib, threading, hmac, logging, secrets
from email.message import EmailMessage
from flask import Flask, request, jsonify, Response, send_from_directory, abort
from markupsafe import escape

app = Flask(__name__, static_folder="static", static_url_path="")
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024
UPLOAD_DIR = os.environ.get("UPLOAD_DIR", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)
DB = os.environ.get("DB_PATH", "enquiries.db")
ADMIN_USER = os.environ.get("ADMIN_USER", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "")
SMTP_HOST = os.environ.get("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "465"))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")
NOTIFY_TO = os.environ.get("NOTIFY_TO", SMTP_USER)
logging.basicConfig(level=logging.INFO)

CATEGORIES = {
    "Agricultural & Farm Machinery", "Construction & Mining Machinery",
    "Industrial & Manufacturing Machinery", "Medical & Cleaning Equipment",
    "Food Processing & Packaging Machinery", "Printing Machinery & Equipments",
    "Recycling & Waste Management", "Automobile & Commercial Vehicles",
    "Power Tools", "Accessories & Attachments", "Components & Spare Parts",
}

def db():
    con = sqlite3.connect(DB)
    con.row_factory = sqlite3.Row
    return con

def init_db():
    with db() as c:
        c.execute("""CREATE TABLE IF NOT EXISTS enquiries(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created TEXT DEFAULT (datetime('now')),
            name TEXT, contact TEXT, category TEXT, message TEXT,
            status TEXT DEFAULT 'new')""")
        c.execute("""CREATE TABLE IF NOT EXISTS products(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT, category TEXT, description TEXT, image TEXT)""")
init_db()

_hits = {}
def rate_limited(ip, limit=5, window=600):
    now = time.time()
    hits = [t for t in _hits.get(ip, []) if now - t < window]
    if len(hits) >= limit:
        _hits[ip] = hits
        return True
    hits.append(now)
    _hits[ip] = hits
    return False

def send_mail(row):
    if not (SMTP_USER and SMTP_PASS and NOTIFY_TO):
        app.logger.info("SMTP not configured; skipping email")
        return
    try:
        m = EmailMessage()
        m["Subject"] = f"New enquiry #{row['id']}: {row['category']}"
        m["From"], m["To"] = SMTP_USER, NOTIFY_TO
        m.set_content(f"Name: {row['name']}\nContact: {row['contact']}\n"
                      f"Category: {row['category']}\n\n{row['message']}")
        with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=15) as s:
            s.login(SMTP_USER, SMTP_PASS)
            s.send_message(m)
    except Exception as e:
        app.logger.error("Email failed: %s", e)

@app.get("/")
def home():
    return send_from_directory("static", "index_updated.html")

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/api/enquiry")
def enquiry():
    d = request.get_json(silent=True) or {}
    if d.get("website"):                       # honeypot: bots fill this
        return {"ok": True}
    ip = request.headers.get("X-Forwarded-For", request.remote_addr or "").split(",")[0].strip()
    if rate_limited(ip):
        return {"ok": False, "error": "Too many requests. Please try again later."}, 429
    name = str(d.get("name", "")).strip()[:100]
    contact = str(d.get("contact", "")).strip()[:120]
    category = str(d.get("category", "")).strip()
    message = str(d.get("message", "")).strip()[:2000]
    if not name or not message or len(contact) < 5:
        return {"ok": False, "error": "Please fill in your name, contact and message."}, 400
    if not re.search(r"@|\d{6,}", contact):
        return {"ok": False, "error": "Enter a valid phone number or email."}, 400
    if category not in CATEGORIES:
        category = "Other"
    with db() as c:
        cur = c.execute("INSERT INTO enquiries(name,contact,category,message) VALUES(?,?,?,?)",
                        (name, contact, category, message))
        row = dict(id=cur.lastrowid, name=name, contact=contact, category=category, message=message)
    threading.Thread(target=send_mail, args=(row,), daemon=True).start()
    return {"ok": True, "id": row["id"]}

def authed():
    a = request.authorization
    return bool(ADMIN_PASSWORD and a and
                hmac.compare_digest(a.username or "", ADMIN_USER) and
                hmac.compare_digest(a.password or "", ADMIN_PASSWORD))

def need_auth():
    return Response("Login required", 401, {"WWW-Authenticate": 'Basic realm="SVL Admin"'})

@app.get("/admin")
def admin():
    if not authed():
        return need_auth()
    with db() as c:
        rows = c.execute("SELECT * FROM enquiries ORDER BY id DESC LIMIT 500").fetchall()
    tr = "".join(
        f"<tr class='{escape(r['status'])}'><td>{r['id']}</td><td>{escape(r['created'])}</td>"
        f"<td>{escape(r['name'])}</td><td>{escape(r['contact'])}</td><td>{escape(r['category'])}</td>"
        f"<td>{escape(r['message'])}</td><td>{escape(r['status'])}"
        f"<form method='post' action='/admin/done/{r['id']}' style='display:inline'>"
        f"<button>Mark done</button></form></td></tr>" for r in rows)
    html = ("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'>"
            "<title>SVL enquiries</title><style>body{font:15px Arial;margin:20px}table{border-collapse:collapse;width:100%}"
            "td,th{border:1px solid #ccc;padding:6px;text-align:left;vertical-align:top}tr.new{background:#fff6d6}"
            "th{background:#0b3a8a;color:#fff}</style><h1>Enquiries</h1><p><a href='/admin/products'>Manage products</a> | <a href='/admin/export.csv'>Download CSV</a></p>"
            "<div style='overflow-x:auto'><table><tr><th>ID<th>Received (UTC)<th>Name<th>Contact<th>Category<th>Message<th>Status</tr>"
            + tr + "</table></div>")
    return html

@app.post("/admin/done/<int:eid>")
def done(eid):
    if not authed():
        return need_auth()
    with db() as c:
        c.execute("UPDATE enquiries SET status='done' WHERE id=?", (eid,))
    return Response(status=303, headers={"Location": "/admin"})

@app.get("/admin/export.csv")
def export():
    if not authed():
        return need_auth()
    with db() as c:
        rows = c.execute("SELECT * FROM enquiries ORDER BY id").fetchall()
    out = io.StringIO()
    w = csv.writer(out)
    w.writerow(rows[0].keys() if rows else ["id", "created", "name", "contact", "category", "message", "status"])
    for r in rows:
        w.writerow([("'" + str(v) if str(v)[:1] in "=+-@" else v) for v in tuple(r)])
    return Response(out.getvalue(), mimetype="text/csv",
                    headers={"Content-Disposition": "attachment; filename=enquiries.csv"})

def same_origin():
    o = request.headers.get("Origin") or request.headers.get("Referer") or ""
    return o.split("//", 1)[-1].split("/", 1)[0] == request.host

def sniff(data):
    if data[:3] == b"\xff\xd8\xff": return "jpg"
    if data[:8] == b"\x89PNG\r\n\x1a\n": return "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP": return "webp"
    return None

@app.get("/api/products")
def products():
    with db() as c:
        rows = c.execute("SELECT * FROM products ORDER BY id DESC").fetchall()
    return jsonify([dict(id=r["id"], name=r["name"], category=r["category"], description=r["description"],
                         image=("/uploads/" + r["image"]) if r["image"] else "") for r in rows])

@app.get("/uploads/<path:fn>")
def uploads(fn):
    if not re.fullmatch(r"[a-f0-9]{16}\.(jpg|png|webp)", fn):
        abort(404)
    return send_from_directory(os.path.abspath(UPLOAD_DIR), fn, max_age=86400)

@app.get("/admin/products")
def admin_products():
    if not authed():
        return need_auth()
    with db() as c:
        rows = c.execute("SELECT * FROM products ORDER BY id DESC").fetchall()
    opts = "".join(f"<option>{escape(x)}</option>" for x in sorted(CATEGORIES))
    tr = "".join(
        f"<tr><td>{r['id']}</td><td>{escape(r['name'])}</td><td>{escape(r['category'])}</td>"
        f"<td>{escape(r['description'])}</td><td>{'yes' if r['image'] else 'no'}</td>"
        f"<td><form method='post' action='/admin/products/delete/{r['id']}' onsubmit=\"return confirm('Delete this product?')\">"
        f"<button>Delete</button></form></td></tr>" for r in rows)
    return ("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'>"
            "<title>SVL products</title><style>body{font:15px Arial;margin:20px;max-width:900px}"
            "table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:6px;text-align:left}"
            "th{background:#0b3a8a;color:#fff}form.add{display:grid;gap:10px;margin:16px 0;max-width:520px}"
            "input,select,textarea{padding:8px;font:inherit}</style><h1>Products</h1><p><a href='/admin'>Back to enquiries</a></p>"
            "<h2>Add a machine</h2><form class=add method=post action='/admin/products/add' enctype='multipart/form-data'>"
            "<input name=name placeholder='Machine name' required maxlength=120>"
            f"<select name=category>{opts}</select>"
            "<textarea name=description rows=3 maxlength=500 placeholder='Short description (optional)'></textarea>"
            "<input type=file name=image accept='image/jpeg,image/png,image/webp'>"
            "<button>Add product</button></form><h2>Current products</h2>"
            "<table><tr><th>ID<th>Name<th>Category<th>Description<th>Photo<th></tr>" + tr + "</table>")

@app.post("/admin/products/add")
def product_add():
    if not authed():
        return need_auth()
    if not same_origin():
        abort(403)
    name = request.form.get("name", "").strip()[:120]
    category = request.form.get("category", "")
    desc = request.form.get("description", "").strip()[:500]
    if not name or category not in CATEGORIES:
        abort(400)
    image = ""
    f = request.files.get("image")
    if f and f.filename:
        data = f.read()
        ext = sniff(data)
        if not ext:
            return Response("Photo must be a JPG, PNG or WebP image.", 400)
        image = secrets.token_hex(8) + "." + ext
        with open(os.path.join(UPLOAD_DIR, image), "wb") as out:
            out.write(data)
    with db() as c:
        c.execute("INSERT INTO products(name,category,description,image) VALUES(?,?,?,?)", (name, category, desc, image))
    return Response(status=303, headers={"Location": "/admin/products"})

@app.post("/admin/products/delete/<int:pid>")
def product_delete(pid):
    if not authed():
        return need_auth()
    if not same_origin():
        abort(403)
    with db() as c:
        r = c.execute("SELECT image FROM products WHERE id=?", (pid,)).fetchone()
        c.execute("DELETE FROM products WHERE id=?", (pid,))
    if r and r["image"]:
        try: os.remove(os.path.join(UPLOAD_DIR, r["image"]))
        except OSError: pass
    return Response(status=303, headers={"Location": "/admin/products"})

@app.get("/robots.txt")
def robots():
    return Response(f"User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: {request.host_url}sitemap.xml\n", mimetype="text/plain")

@app.get("/sitemap.xml")
def sitemap():
    return Response(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{request.host_url}</loc></url></urlset>', mimetype="application/xml")

@app.after_request
def headers(r):
    r.headers["X-Content-Type-Options"] = "nosniff"
    r.headers["X-Frame-Options"] = "SAMEORIGIN"
    r.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return r

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "8000")))

