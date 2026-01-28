// Declarar io como global (viene del CDN de Socket.io)
declare const io: any;

// Define la estructura de un mensaje
interface ChatMessage {
  username: string;
  text: string;
  timestamp: number;
}

// Inicializar Socket.io cliente - se conecta automáticamente al servidor
const socket = io();

// Variables globales
let username = '';

// Elementos del DOM
const usernameModal = document.getElementById('usernameModal')!;
const usernameInput = document.getElementById(
  'usernameInput',
) as HTMLInputElement;
const joinButton = document.getElementById('joinButton')!;
const messagesDiv = document.getElementById('messages')!;
const messageInput = document.getElementById(
  'messageInput',
) as HTMLInputElement;
const sendButton = document.getElementById('sendButton')!;

// Evento: Usuario elige su nombre
joinButton.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (name) {
    username = name;
    usernameModal.classList.add('hidden');
    messageInput.focus();
  }
});

// Permitir Enter para unirse
usernameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    joinButton.click();
  }
});

// Función para enviar un mensaje
function sendMessage() {
  const text = messageInput.value.trim();
  if (text && username) {
    const message: ChatMessage = {
      username,
      text,
      timestamp: Date.now(),
    };

    // Emitir el evento 'chat message' al servidor
    socket.emit('chat message', message);

    // Limpiar input
    messageInput.value = '';
    messageInput.focus();
  }
}

// Evento: Click en botón enviar
sendButton.addEventListener('click', sendMessage);

// Evento: Presionar Enter en el input
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// Evento: Recibir un mensaje del servidor
// Este evento se dispara cuando CUALQUIER cliente envía un mensaje
socket.on('chat message', (msg: ChatMessage) => {
  displayMessage(msg);
});

// Función para mostrar un mensaje en el DOM
function displayMessage(msg: ChatMessage) {
  const isOwn = msg.username === username;

  const container = document.createElement('div');
  container.className = `message-container ${isOwn ? 'own' : 'other'}`;

  const time = new Date(msg.timestamp).toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });

  container.innerHTML = `
    <div class="message-info">
      <span class="username">${escapeHtml(msg.username)}</span>
      <span class="time">${time}</span>
    </div>
    <div class="message">
      <span class="text">${escapeHtml(msg.text)}</span>
    </div>
  `;

  messagesDiv.appendChild(container);

  // Scroll automático hacia el último mensaje
  messagesDiv.scrollTo({
    top: messagesDiv.scrollHeight,
    behavior: 'smooth',
  });
}

// Función de seguridad: escapar HTML para prevenir XSS
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Eventos de conexión/desconexión para debugging
socket.on('connect', () => {
  console.log('✅ Conectado al servidor Socket.io');
});

socket.on('disconnect', () => {
  console.log('❌ Desconectado del servidor');
});
