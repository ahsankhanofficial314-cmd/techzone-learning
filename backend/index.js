const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const autoSeed = require('./autoSeed');

// Load env vars
dotenv.config();

// Connect to database and seed memory
connectDB().then(() => autoSeed());

// Route files
const auth = require('./routes/auth');
const courses = require('./routes/courses');
const students = require('./routes/students');

const app = express();

// Body parser
app.use(express.json());

// Professional Logging Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - IP: ${req.ip}`);
  next();
});

// Enable CORS with support for local network and tunnels
app.use(cors({
  origin: '*', // For development, allow all origins to prevent mobile blocked requests
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Bypass-Tunnel-Reminder', 'ngrok-skip-browser-warning']
}));

// Mount routers
app.use('/api/auth', auth);
app.use('/api/courses', courses);
app.use('/api/students', students);

// Serve static assets in production
const frontendPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendPath));

// Handle SPA routing: All non-API routes go to the frontend index.html
app.use((req, res) => {
  if (req.url.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'API route not found' });
  }
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;

const startServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is in use, trying ${port + 1}...`);
      startServer(Number(port) + 1);
    } else {
      console.error('Server error:', err);
    }
  });
};

module.exports = app;

if (require.main === module) {
  startServer(PORT);
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
});
