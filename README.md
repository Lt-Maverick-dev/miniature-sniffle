# Real-Time Chat Application

A fully functional real-time chat application built with Node.js, Socket.io, and vanilla JavaScript. This application demonstrates WebSocket technology for instant bidirectional communication between clients and server.

## Features

### Core Features
- ✅ Real-time message broadcasting
- ✅ Username support with unique identifiers
- ✅ Message timestamps and auto-scroll
- ✅ Visual distinction between own messages and others'
- ✅ Connection status indicators (connected/disconnected)
- ✅ User join/leave notifications
- ✅ Typing indicators
- ✅ Active user list
- ✅ Connection error handling and reconnection logic

### Technical Features
- WebSocket communication using Socket.io
- Event-driven architecture
- Real-time bidirectional communication
- Message validation and sanitization
- Connection status tracking
- Error handling and logging

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Socket.io** - WebSocket library with fallback support

### Frontend
- **Vanilla JavaScript** - Client-side logic
- **HTML5** - Structure
- **CSS3** - Styling with responsive design

## Project Structure

```
real-time-chatting/
├── server/
│   ├── index.js          # Main server file
│   └── package.json      # Server dependencies
├── client/
│   ├── index.html        # Chat interface
│   ├── styles.css        # Styling
│   └── script.js         # Client-side logic
├── package.json          # Root package.json
└── README.md             # Documentation
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-time-chatting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   # Production mode
   npm start
   
   # Development mode (with auto-restart)
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

1. **Join the chat**: Enter a username and click "Join Chat"
2. **Send messages**: Type in the input field and press Enter or click Send
3. **See active users**: View the sidebar to see who's online
4. **Typing indicators**: See when others are typing
5. **Multiple users**: Open multiple browser tabs to simulate multiple users

## API Events

### Client to Server
- `join` - User joins the chat
- `chat_message` - Send a message
- `typing` - Typing indicator

### Server to Client
- `connect` - Connection established
- `disconnect` - Connection lost
- `user_list` - List of active users
- `user_joined` - New user joined
- `user_left` - User left
- `message` - New chat message
- `typing` - Typing indicator

## Message Format

```javascript
{
  id: "unique-message-id",
  username: "User123",
  content: "Hello everyone!",
  timestamp: "2026-01-04T10:30:00Z",
  type: "message"
}
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development

### Adding Features

1. **Backend features**: Modify `server/index.js`
2. **Frontend features**: Modify `client/script.js`
3. **Styling**: Modify `client/styles.css`
4. **Structure**: Modify `client/index.html`

### Testing

1. **Multi-tab testing**: Open multiple browser tabs to test real-time synchronization
2. **Connection testing**: Test reconnection when server restarts
3. **Message ordering**: Verify proper sequence delivery
4. **Performance testing**: Test with multiple concurrent connections

### Development Commands

```bash
# Start development server with auto-restart
npm run dev

# Start production server
npm start
```

## Security Considerations

- Messages are not persisted (in-memory only)
- No authentication system implemented
- CORS enabled for all origins (development only)
- Input validation should be added for production use

## Future Enhancements

- [ ] Message persistence (database integration)
- [ ] User authentication and registration
- [ ] Private messaging
- [ ] Multiple chat rooms
- [ ] File/image sharing
- [ ] Emoji support
- [ ] User avatars
- [ ] Message history
- [ ] Sound notifications
- [ ] Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Learning Objectives

This project helps you understand:
- How WebSockets differ from HTTP requests
- Persistent connection management
- Real-time bidirectional communication
- Event-driven architecture
- Handling asynchronous message flows
- Client-server state synchronization