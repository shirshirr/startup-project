require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB(process.env.MONGODB_URI);

// Routes

app.use('/api/auth', require('./routes/auth'));
app.use('/api/investors', require('./routes/investors'));
app.use('/api/startups', require('./routes/startups'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.get('/', (req, res) => res.send('API running'));

// Serve frontend build folder
// Serve frontend build
app.use(express.static(path.join(__dirname, "..", "frontend", "build")));

// Catch-all (no wildcard pattern)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "build", "index.html"));
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
