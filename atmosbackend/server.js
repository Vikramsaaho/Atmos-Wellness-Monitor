// server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import wellnessRoutes from "./routes/wellnessRoutes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

// ---------------- Middleware ----------------
app.use(cors());
app.use(express.json());

// ---------------- Routes ----------------
app.use("/api/wellness", wellnessRoutes);

// ---------------- MongoDB ----------------
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/atmos")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ---------------- Socket.io ----------------
const io = new Server(server, {
  cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] },
});

io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  // Example events (pulse & kudos)
  socket.on("pulseUpdate", (data) => {
    io.emit("pulseData", data);
  });

  socket.on("kudos", (data) => {
    io.emit("newKudos", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

// Make io available inside routes
app.set("io", io);

// ---------------- Health Check ----------------
app.get("/", (req, res) => res.send("🌤️ Atmos Backend Running 🚀"));

// ---------------- Start Server ----------------
const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
