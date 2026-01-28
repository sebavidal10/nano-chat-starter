# Nano Chat

Un ejemplo **ultra-minimalista** de chat en tiempo real usando WebSockets.

**Características:**

- Servidor de **menos de 40 líneas** de código
- Código comentado y fácil de entender
- Interfaz con **modo oscuro**
- Sin frameworks frontend
- TypeScript

---

## Cómo Funciona

```mermaid
sequenceDiagram
    participant U1 as Usuario 1
    participant S as Servidor
    participant U2 as Usuario 2

    U1->>S: Conectar
    U2->>S: Conectar

    Note over S: Servidor mantiene<br/>ambas conexiones abiertas

    U1->>S: Enviar mensaje "Hola"
    S->>U1: Broadcast "Hola"
    S->>U2: Broadcast "Hola"

    Note over U1,U2: Ambos ven el mensaje<br/>instantáneamente

    U2->>S: Enviar mensaje "¿Qué tal?"
    S->>U1: Broadcast "¿Qué tal?"
    S->>U2: Broadcast "¿Qué tal?"
```

**Flujo:**

1. Los usuarios se conectan al servidor vía WebSocket
2. El servidor mantiene las conexiones abiertas
3. Cuando un usuario envía un mensaje, el servidor lo reenvía a todos los conectados
4. Todos reciben el mensaje instantáneamente

---

## Deploy en Railway

Railway es ideal para apps con WebSockets porque mantiene servidores persistentes (a diferencia de plataformas serverless como Vercel, donde las funciones "duermen" y cierran las conexiones).

### Vercel: Serverless (Funciones que "duermen")

Vercel está optimizado para **sitios estáticos** y **APIs serverless**:

```
Usuario hace request → Vercel "despierta" una función → Responde → Función "duerme"
```

**Problema para chats:**

- Las conexiones WebSocket necesitan estar **siempre abiertas**
- Vercel "mata" las funciones después de un tiempo
- No hay un servidor persistente

### Railway: Servidor Persistente (Siempre vivo)

Railway despliega un **servidor real** que corre 24/7:

```
Servidor siempre activo → Múltiples clientes conectados → Conexiones WebSocket permanentes
```

**Ventajas para chats:**

- El servidor nunca "duerme"
- Las conexiones WebSocket permanecen abiertas
- Los usuarios pueden enviar/recibir mensajes instantáneamente
- Perfecto para apps en tiempo real

### Resumen

| Característica | Vercel                           | Railway                         |
| -------------- | -------------------------------- | ------------------------------- |
| **Tipo**       | Serverless                       | Servidor persistente            |
| **WebSockets** | Limitado                         | Soporte completo                |
| **Ideal para** | Sitios estáticos, APIs REST      | Chats, juegos, WebSockets       |
| **Costo**      | Gratis (con límite de ejecución) | Gratis (con límite de recursos) |

---

## Instalación y Uso

### Prerrequisitos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (viene con Node.js)

### Pasos

**1. Clonar el repositorio**

```bash
git clone <tu-repo-url>
cd nano-chat
```

**2. Instalar dependencias**

```bash
npm install
```

**3. Ejecutar en modo desarrollo**

```bash
npm run dev
```

El servidor se iniciará en **http://localhost:3000**

**4. Probar el chat**

1. Abre **http://localhost:3000** en tu navegador
2. Elige un nombre de usuario
3. Abre **otra pestaña** (o navegador) en la misma URL
4. Elige un nombre diferente
5. Envía mensajes y verás que aparecen **instantáneamente** en ambas pestañas

---

## Compilar para producción

```bash
# Compilar TypeScript a JavaScript
npm run build

# Ejecutar el servidor compilado
npm start
```

Los archivos compilados estarán en `/dist`.

---

## Estructura del Proyecto

```
nano-chat/
├── server.ts              # Servidor Socket.io (< 40 líneas)
├── public/
│   ├── index.html         # Interfaz (modo oscuro)
│   └── client.ts          # Cliente Socket.io
├── package.json           # Dependencias y scripts
├── tsconfig.json          # Configuración TypeScript
├── railway.json           # Config de despliegue Railway
└── README.md              # Este archivo
```

### ¿Cómo funciona?

#### Servidor (server.ts)

```typescript
// Cliente se conecta
io.on('connection', (socket) => {
  console.log('Usuario conectado');

  // Recibe mensaje
  socket.on('chat message', (msg) => {
    // Envía a TODOS los clientes
    io.emit('chat message', msg);
  });

  // Cliente se desconecta
  socket.on('disconnect', () => {
    console.log('Usuario desconectado');
  });
});
```

**Flujo:**

1. Un cliente se conecta → Evento `connection`
2. Cliente envía mensaje → Evento `chat message`
3. Servidor reenvía a todos → `io.emit()`
4. Cliente se desconecta → Evento `disconnect`

#### Cliente (client.ts)

```typescript
// Conectar al servidor
const socket = io();

// Enviar mensaje
socket.emit('chat message', { username: 'Juan', text: 'Hola!' });

// Recibir mensajes
socket.on('chat message', (msg) => {
  displayMessage(msg);
});
```

**Flujo:**

1. Se conecta automáticamente al servidor
2. Escucha eventos del servidor
3. Envía eventos cuando el usuario escribe

---

## Conceptos Cubiertos

1. **WebSockets vs HTTP** - Cuándo usar cada uno
2. **Socket.io Events** - Eventos personalizados
3. **Broadcasting** - Enviar mensajes a múltiples clientes
4. **TypeScript** - Tipado básico para interfaces
5. **Express + Socket.io** - Integración servidor HTTP + WebSocket
6. **Deployment** - Diferencia entre serverless y servidores persistentes

---

## Posibles Mejoras

Ejemplos de funcionalidades adicionales:

- **Autenticación** - Login con usuarios permanentes
- **Base de datos** - Guardar mensajes en MongoDB/PostgreSQL
- **Salas múltiples** - Crear diferentes canales de chat
- **Lista de usuarios** - Mostrar quién está online
- **"Usuario está escribiendo..."** - Indicador en tiempo real
- **Envío de imágenes** - Compartir archivos
- **Notificaciones** - Alertas cuando hay mensajes nuevos
- **Temas personalizables** - Modo claro/oscuro

---

## Licencia

MIT - Proyecto de libre uso.
