const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const itemRoutes = require('./models/Item');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', itemRoutes);

// 404 handler for unknown endpoints
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler
app.use((err, req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error('Missing MONGO_URI in environment variables');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB Connected');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  if (err.message.includes('querySrv')) {
    console.error('Failed to start server: MongoDB SRV lookup failed.');
    console.error('If you are on a restricted network, try a non-SRV connection string (mongodb://...) in MONGO_URI.');
  } else {
    console.error('Failed to start server:', err.message);
  }
  process.exit(1);
});
