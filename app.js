const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRouter = require('./routers/authRouter');

// Load environment variables
dotenv.config();

// Connect to MongoDB (if needed, uncomment and set DB_URL in .env)
mongoose.connect(process.env.DB_URL).then(()=>{
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('MongoDB connection error:', err);
});

// Middleware to parse JSON bodies
app.use(express.json());
app.use('/auth', authRouter);

// Sample route
app.get('/', (req, res) => {
  res.send('Hello World!');
});


module.exports = app; // Export the app for testing or further configuration