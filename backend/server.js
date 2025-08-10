import path from "path";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import fs from "fs";

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import userRoutes from "./routes/user.routes.js";

import connectToMongoDB from "./db/connectToMongoDB.js";
import { app, server } from "./socket/socket.js";

// ✅ กำหนด __dirname ให้ใช้งานได้ใน ESM
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const backendEnv = path.join(__dirname, ".env");       // backend/.env
const rootEnv    = path.join(__dirname, "../.env");    // root/.env (ไว้ใช้ตอน Docker)

dotenv.config({ path: fs.existsSync(backendEnv) ? backendEnv : rootEnv });

console.log("[ENV] loaded:", fs.existsSync(backendEnv) ? "backend/.env" : "root/.env");
console.log("[ENV] MONGO_DB_URI =", process.env.MONGO_DB_URI);

const PORT = process.env.PORT || 5000;

app.use(express.json()); // to parse the incoming requests with JSON payloads (from req.body)
app.use(cookieParser());

app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("*", (req, res) => {
	res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

server.listen(PORT, () => {
	connectToMongoDB();
	console.log(`Server Running on port ${PORT}`);
});
