const app = require('./app'); // Import the app from app.js
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();
const port = process.env.PORT || 7000; 

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});