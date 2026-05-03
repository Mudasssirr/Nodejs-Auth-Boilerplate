require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(morgan('dev')); // Logging
app.use(express.json());
app.use(cors());

// Brute Force Protection (Rate Limit)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, // Max 100 requests per 15 minutes
    message: "Too many requests, please try again later."
});
app.use('/api', limiter);

app.get('/test', (req, res) => {
    res.send("Server is working!");
});

// Routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));