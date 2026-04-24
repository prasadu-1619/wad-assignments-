// server.js
// A simple Express server that serves static files

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve everything in the /public folder as static files
// e.g. public/index.html is available at http://localhost:3000/
app.use(express.static(path.join(__dirname, 'public')));

// Named route for the About page
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Fallback: any unknown route returns index.html
// Useful for single-page apps or custom 404 handling
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
  console.log(`📁 Serving static files from /public`);
  console.log(`🛑 Press Ctrl+C to stop`);
});
