# SVL Machines – React + Node.js

Separate from the Flask site; nothing there is touched.

## Run locally
```
cp .env.example .env      # set JWT_SECRET and ADMIN_PASSWORD_HASH
cd backend && npm install
node -e "console.log(require('bcryptjs').hashSync('YourPassword',10))"   # paste into .env
npm start                                        # API on :5000
cd ../frontend && npm install && npm run dev     # site on :5173 (proxies /api)
```
Admin: `/admin`. Production: `npm run build` in frontend; the backend serves `frontend/dist`.

## Docker
`docker compose up --build` then open http://localhost:5000 (SQLite persists in the `svl-data` volume).

## Render
New Web Service, Docker, from GitHub. Add the env vars from `.env.example` (`DB_PATH=/data/svl.db`) and a **persistent disk mounted at `/data`**, otherwise enquiries are lost on redeploy.

## Migrating old data
Copy (never move) the Flask `.db` file, set `DB_PATH` to the copy, and make `backend/database/db.js` match its table/columns.

## Images
Put the original `logo.png`, `hero.jpg`, `about.jpg` and category photos (`agricultural`, `construction`, `industrial`, `medical`, `food`, `printing`, `recycling`, `vehicles`, `tools`, `accessories`, `parts` – all `.jpg`) in `frontend/public/images/`. Keep each under ~300 KB.
