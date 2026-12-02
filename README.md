<<<<<<< HEAD
# SVL Machines website with backend

Flask app: serves the site, stores quote enquiries in SQLite, emails the client, and gives an admin page.

## Run locally
    pip install -r requirements.txt
    export ADMIN_PASSWORD=yourpassword SMTP_USER=... SMTP_PASS=... 
    python app.py            # http://localhost:8000  and  /admin

## Run with Docker
    docker build -t svl-site .
    docker run -d -p 80:8000 --env-file .env -v svl-data:/data --restart unless-stopped svl-site

## Endpoints
- POST /api/enquiry  – form submission (rate limited, honeypot)
- GET  /admin        – enquiry list (basic auth), /admin/export.csv
- GET  /health       – uptime check

## Deploy
Any VPS or AWS EC2/Lightsail with Docker. Put Nginx or Caddy in front for HTTPS. Back up the /data volume.
=======
# SVL-Machines-Website
SVL Machines – Professional machinery sourcing, import and export website featuring agricultural, industrial, construction, medical, food processing machinery, accessories, attachments and spare parts. Built with Python Flask, HTML, CSS and JavaScript.
>>>>>>> origin/main
