import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ รูปอยู่ backend/images
const IMAGES_DIR = path.join(__dirname, "..", "images");

const cache = { male: null, female: null };

function listImages(gender) {
  const dir = path.join(IMAGES_DIR, gender);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
}

export function getRandomProfileUrl(gender = "male") {
  const key = gender === "female" ? "female" : "male";
  if (!cache[key]) cache[key] = listImages(key);

  const files = cache[key] || [];
  if (files.length === 0) return ""; // ไม่มีไฟล์ → ให้ frontend ใช้ default เอง

  const pick = files[Math.floor(Math.random() * files.length)];
  return `/images/${key}/${encodeURIComponent(pick)}`;
}
