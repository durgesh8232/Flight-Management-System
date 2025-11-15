require('dotenv').config(); // This MUST be the first line of the file

const express = require('express');
const cors = require('cors');
const path = require('path');

// Import all your route files
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Serve the frontend files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// The catch-all route for the frontend (MUST BE LAST)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n--- Server is LIVE ---`);
    console.log(`Access your app here: http://localhost:${PORT}`);
    console.log(`----------------------\n`);
});

