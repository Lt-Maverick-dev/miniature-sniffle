const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Serve static files from the client directory
app.use(express.static(__dirname + '/../client'));

// Store connected users
const users = new Map();
let userCount = 0;

// Handle new connections
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);
  
  // Handle user joining
  socket.on('join', (data) => {
    const username = data.username || `User${++userCount}`;
    const user = {
      id: socket.id,
      username: username,
      joinedAt: new Date().toISOString()
    };
    
    users.set(socket.id, user);
    
    // Notify all users about new user
    socket.broadcast.emit('user_joined', {
      username: user.username,
      timestamp: new Date().toISOString()
    });
    
    // Send current user list to the new user
    socket.emit('user_list', Array.from(users.values()));
    
    // Send welcome message to the new user
    socket.emit('message', {
      type: 'system',
      content: `Welcome to the chat, ${user.username}!`,
      timestamp: new Date().toISOString()
    });
    
    console.log(`${username} joined the chat`);
  });
  
  // Handle typing indicators
  socket.on('typing', (data) => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('typing', {
        username: user.username,
        isTyping: data.isTyping
      });
    }
  });
  
  // Handle chat messages
  socket.on('chat_message', (data) => {
    const user = users.get(socket.id);
    if (user) {
      const message = {
        id: Date.now().toString(),
        username: user.username,
        content: data.content,
        timestamp: new Date().toISOString(),
        type: 'message'
      };
      
      // Broadcast message to all other users
      io.emit('message', message);
      console.log(`Message from ${user.username}: ${data.content}`);
    }
  });
  
  // Handle disconnections
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      
      // Notify all users about user leaving
      io.emit('user_left', {
        username: user.username,
        timestamp: new Date().toISOString()
      });
      
      console.log(`${user.username} left the chat`);
    }
  });
});

// Handle errors
io.on('connection_error', (err) => {
  console.error('Connection error:', err);
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Chat application ready!');
});