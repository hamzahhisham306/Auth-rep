import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import setupNotificationHandlers from './socket/socket.js';
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const httpServer = createServer(app);

httpServer.timeout = 900000;
httpServer.keepAliveTimeout = 900000;
httpServer.headersTimeout = 900000;

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling'],
  maxHttpBufferSize: 1e8,
  pingTimeout: 60000,
});

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error("Authentication error"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded._id;
    socket.user = decoded;
    next();
  } catch (err) {
    next(new Error("Authentication error"));
  }
});

io.on("connection", (socket) => {
  console.log(`User ${socket.userId} connected`);

  socket.join(`user:${socket.userId}`);
  console.log(`User ${socket.userId} joined room: user:${socket.userId}`);

  setupNotificationHandlers(io, socket);

  socket.on("disconnect", () => {
    console.log(`User ${socket.userId} disconnected`);
  });
});

app.set("io", io);

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    optionsSuccessStatus: 200
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("mongodb is connected"))
  .catch((e) => console.log(e));

app.use("/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error('Error:', err.stack);

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File too large. Maximum size is 500MB.'
    });
  }

  res.status(500).json({
    success: false,
    message: err.message || "Something went wrong",
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is now running on port ${PORT} with Socket.IO support`);
});