FROM node:20-alpine AS fe
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend ./
RUN npm run build

FROM node:20-alpine
RUN apk add --no-cache python3 make g++
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install --omit=dev
COPY backend ./
COPY --from=fe /app/frontend/dist /app/frontend/dist
ENV NODE_ENV=production PORT=5000 DB_PATH=/data/svl.db
VOLUME /data
EXPOSE 5000
CMD ["node","server.js"]
