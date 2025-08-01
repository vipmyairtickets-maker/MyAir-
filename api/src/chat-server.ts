// src/chat-server.ts
import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server as IOServer } from 'socket.io';
import { createChatRoutes } from './routes/chat.routes';

dotenv.config();

const PORT = parseInt(process.env.CHAT_PORT || '3001', 10);
const FRONTEND = process.env.FRONTEND_URL || '*';

const app = express();
app.use(cors({ origin: FRONTEND, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const server = http.createServer(app);
const io = new IOServer(server, {
  cors: { origin: FRONTEND, credentials: true },
});

// Вешаем только чат-роуты
app.use('/chat', createChatRoutes(io));

server.listen(PORT, () => {
  console.log(`🤖 Chat server listening on http://localhost:${PORT}/chat`);
});
