import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

// Define la estructura de un mensaje para TypeScript
interface ChatMessage {
  username: string;
  text: string;
  timestamp: number;
}

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Servir archivos estáticos (index.html, client.js, etc.)
app.use(express.static('public'));

// Evento: Un cliente se conecta
io.on('connection', (socket) => {
  console.log('✅ Usuario conectado:', socket.id);

  // Evento: Recibir un mensaje del cliente
  socket.on('chat message', (msg: ChatMessage) => {
    console.log(`💬 Mensaje de ${msg.username}: ${msg.text}`);
    // Emitir el mensaje a TODOS los clientes conectados (incluso al que lo envió)
    io.emit('chat message', msg);
  });

  // Evento: Cliente se desconecta
  socket.on('disconnect', () => {
    console.log('❌ Usuario desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
