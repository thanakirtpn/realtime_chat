FROM node:20-alpine

WORKDIR /app

# ติดตั้ง dependencies
COPY package*.json ./
RUN npm install

# ✅ คัดลอกโค้ดทั้งหมดจาก backend/
COPY backend/ ./

# ✅ คัดลอก .env.example ให้แน่ใจว่าอยู่ใน container
COPY backend/.env.example .env.example

# ✅ ถ้าไม่มี .env → สร้างจาก .env.example
RUN sh -c '[ -s .env ] || cp .env.example .env'

# ✅ คัดลอกรูปภาพ (สามารถเว้นไว้ได้ถ้า images อยู่แล้วใน COPY ด้านบน)
COPY backend/images ./images

EXPOSE 5000
CMD ["node", "server.js"]
