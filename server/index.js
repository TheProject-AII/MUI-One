const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const metricsRoutes = require('./routes/metrics');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/metrics', metricsRoutes);

// WebSocket Events
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Listen for authentication
  socket.on('authenticate', (token) => {
    // TODO: Validate JWT token
    socket.emit('authenticated', { success: true });
  });

  // Listen for monitoring subscription
  socket.on('subscribe-monitoring', (data) => {
    console.log('Client subscribed to monitoring:', data);

    // Start sending real-time metrics
    const metricsInterval = setInterval(() => {
      const metrics = {
        cpu: Math.random() * 100,
        memory: Math.random() * 100,
        disk: Math.random() * 100,
        timestamp: new Date(),
      };
      socket.emit('metrics-update', metrics);

      // Check for alerts
      if (metrics.cpu > 95) {
        socket.emit('alert', {
          id: 'cpu-critical',
          severity: 'CRITICAL',
          type: 'cpu',
          title: 'CPU Critical Alert',
          message: `CPU usage is ${metrics.cpu.toFixed(1)}%`,
          value: metrics.cpu.toFixed(1),
          threshold: 95,
          timestamp: new Date(),
        });
      }
      if (metrics.memory > 95) {
        socket.emit('alert', {
          id: 'memory-critical',
          severity: 'CRITICAL',
          type: 'memory',
          title: 'Memory Critical Alert',
          message: `Memory usage is ${metrics.memory.toFixed(1)}%`,
          value: metrics.memory.toFixed(1),
          threshold: 95,
          timestamp: new Date(),
        });
      }
    }, 5000); // Update every 5 seconds

    socket.on('unsubscribe-monitoring', () => {
      clearInterval(metricsInterval);
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 WebSocket ready for connections`);
  console.log(`📊 API endpoints:`);
  console.log(`   - POST /api/auth/login`);
  console.log(`   - POST /api/auth/refresh`);
  console.log(`   - GET /api/metrics/system`);
  console.log(`   - GET /api/metrics/financial`);
  console.log(`   - GET /api/metrics/all`);
});

module.exports = { app, io, server };
