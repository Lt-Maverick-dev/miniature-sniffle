// Initialize Socket.IO connection
const socket = io();

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const chatInterface = document.getElementById('chat-interface');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');
const messagesContainer = document.getElementById('messages');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const userList = document.getElementById('user-list');
const userCount = document.getElementById('user-count');
const statusDot = document.getElementById('status-dot');
const statusText = document.getElementById('status-text');
const typingIndicator = document.getElementById('typing-indicator');
const typingText = document.getElementById('typing-text');

// State
let currentUser = null;
let isTyping = false;
let typingTimer = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Focus on username input
    usernameInput.focus();
    
    // Join button click
    joinBtn.addEventListener('click', handleJoin);
    
    // Username input key press
    usernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && usernameInput.value.trim()) {
            handleJoin();
        }
    });
    
    // Message input events
    messageInput.addEventListener('keypress', handleKeyPress);
    messageInput.addEventListener('input', handleTyping);
    messageInput.addEventListener('blur', () => stopTyping());
    
    // Send button click
    sendBtn.addEventListener('click', sendMessage);
});

// Socket Event Listeners
socket.on('connect', () => {
    updateStatus('connected', 'Connected');
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    updateStatus('disconnected', 'Disconnected');
    console.log('Disconnected from server');
});

socket.on('connect_error', (error) => {
    updateStatus('error', 'Connection Error');
    console.error('Connection error:', error);
});

socket.on('user_list', (users) => {
    updateUserList(users);
});

socket.on('user_joined', (data) => {
    addSystemMessage(`${data.username} joined the chat`);
    appendNotification(`${data.username} joined`, 'join');
});

socket.on('user_left', (data) => {
    addSystemMessage(`${data.username} left the chat`);
    appendNotification(`${data.username} left`, 'leave');
});

socket.on('message', (message) => {
    appendMessage(message);
    scrollToBottom();
});

socket.on('typing', (data) => {
    if (data.isTyping) {
        typingText.textContent = `${data.username} is typing...`;
        typingIndicator.style.display = 'block';
    } else {
        typingIndicator.style.display = 'none';
    }
});

// Functions
function handleJoin() {
    const username = usernameInput.value.trim();
    if (!username) {
        alert('Please enter a username');
        return;
    }
    
    currentUser = username;
    socket.emit('join', { username });
    
    // Switch to chat interface
    loginScreen.style.display = 'none';
    chatInterface.style.display = 'flex';
    
    messageInput.disabled = false;
    sendBtn.disabled = false;
    messageInput.focus();
    
    // Add welcome message
    addSystemMessage('Welcome to the chat!');
}

function sendMessage() {
    const content = messageInput.value.trim();
    if (!content) return;
    
    socket.emit('chat_message', { content });
    messageInput.value = '';
    stopTyping();
}

function handleKeyPress(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

function handleTyping() {
    if (!isTyping) {
        socket.emit('typing', { isTyping: true });
        isTyping = true;
    }
    
    // Clear existing timer
    if (typingTimer) {
        clearTimeout(typingTimer);
    }
    
    // Set new timer to stop typing after 1 second of inactivity
    typingTimer = setTimeout(() => {
        stopTyping();
    }, 1000);
}

function stopTyping() {
    if (isTyping) {
        socket.emit('typing', { isTyping: false });
        isTyping = false;
    }
}

function appendMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = message.username === currentUser ? 'message own-message' : 'message other-message';
    
    const header = document.createElement('div');
    header.className = 'message-header';
    
    const usernameSpan = document.createElement('span');
    usernameSpan.textContent = message.username;
    
    const timeSpan = document.createElement('span');
    timeSpan.textContent = formatTime(message.timestamp);
    
    header.appendChild(usernameSpan);
    header.appendChild(timeSpan);
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = message.content;
    
    messageElement.appendChild(header);
    messageElement.appendChild(content);
    
    messagesContainer.appendChild(messageElement);
}

function addSystemMessage(content) {
    const messageElement = document.createElement('div');
    messageElement.className = 'message system-message';
    messageElement.style.maxWidth = '100%';
    messageElement.style.alignSelf = 'center';
    messageElement.style.background = '#e9ecef';
    messageElement.style.borderRadius = '12px';
    messageElement.style.margin = '10px 0';
    messageElement.style.padding = '8px 16px';
    messageElement.style.fontSize = '0.9rem';
    messageElement.style.color = '#666';
    messageElement.style.textAlign = 'center';
    
    messageElement.textContent = content;
    messagesContainer.appendChild(messageElement);
    scrollToBottom();
}

function appendNotification(text, type) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = text;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = type === 'join' ? '#2ed573' : '#ff4757';
    notification.style.color = 'white';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '20px';
    notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    notification.style.transition = 'all 0.3s ease';
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function updateUserList(users) {
    userList.innerHTML = '';
    userCount.textContent = `${users.length} online`;
    
    users.forEach(user => {
        const userElement = document.createElement('div');
        userElement.className = 'user-item';
        
        const avatar = document.createElement('div');
        avatar.className = 'user-avatar';
        avatar.textContent = user.username.charAt(0).toUpperCase();
        
        const name = document.createElement('span');
        name.textContent = user.username;
        
        userElement.appendChild(avatar);
        userElement.appendChild(name);
        userList.appendChild(userElement);
    });
}

function updateStatus(status, text) {
    statusDot.className = `status-dot ${status}`;
    statusText.textContent = text;
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Handle page visibility to manage typing indicators
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        stopTyping();
    }
});

// Handle window unload to clean up
window.addEventListener('beforeunload', () => {
    stopTyping();
});