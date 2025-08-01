// src/routes/chat.routes.ts

// если у вас действительно нет @types/socket.io, можно заглушить типы,
// но при наличии skipLibCheck этого обычно не требуется.
// declare module 'socket.io';

import { Router, Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { Server as IOServer, Socket } from 'socket.io';

export function createChatRoutes(io: IOServer) {
  const router = Router();

  // 1) Socket.IO
  io.on('connection', (socket: Socket) => {
    socket.on('join', (sessionId: string) => {
      socket.join(sessionId);
    });
  });

  // 2) REST → WebSocket + Telegram
  router.post(
    '/send-message',
    async (req: Request, res: Response, next: NextFunction) => {
      const { sessionId, text } = req.body as { sessionId: string; text: string };
      if (!sessionId || !text) {
        res.status(400).json({ error: 'sessionId и text обязательны' });
        return;
      }

      io.to(sessionId).emit('new-message', { from: 'client', text });

      try {
        const telegramRes = await axios.post(
          `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
          {
            chat_id: process.env.MANAGER_CHAT_ID,
            text: `[${sessionId}] ${text}`,
          }
        );
        res.status(200).json(telegramRes.data);
      } catch (err) {
        console.error('Telegram send error:', err);
        res.status(500).json({ error: 'Не удалось отправить сообщение в Telegram' });
      }
    }
  );

  // 3) Telegram Webhook → WebSocket
  router.post(
    '/telegram-webhook',
    (req: Request, res: Response) => {
      const msg = (req.body as any).message;
      if (msg?.text) {
        const match = msg.text.match(/^\[([^\]]+)\]\s*(.+)$/);
        if (match) {
          const [, sessionId, text] = match;
          io.to(sessionId).emit('new-message', { from: 'manager', text });
        }
      }
      res.sendStatus(200);
    }
  );

  return router;
}
