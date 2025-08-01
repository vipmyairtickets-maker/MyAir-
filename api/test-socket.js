// test-socket.js
import { io } from 'socket.io-client';

const URL = 'http://localhost:3001';
const sessionId = process.argv[2] || 'testA';

const socket = io(URL, { transports: ['websocket'] });

socket.on('connect', () => {
  console.log(`[${sessionId}] connected, socket.id=${socket.id}`);
  socket.emit('join', sessionId);
});

socket.on('new-message', (m) => {
  console.log(`[${sessionId}] ←`, m);
});
