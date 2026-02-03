require('dotenv').config(); // MUST BE LINE 1
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
// 1. Connect to MongoDB
connectDB();

// 2. Middleware
app.use(cors()); // Allows external requests (important for AWS)
app.use(express.json()); // Parses incoming JSON bodies

// 3. Routes
app.use('/api', chatRoutes);

// 4. Basic Health Check
app.get('/', (req, res) => res.send('Agentic Honey-Pot API is Running...'));

module.exports = app;