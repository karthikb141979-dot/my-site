'use strict';
require('dotenv').config();
const express = require('express');
const path    = require('path');

const app = express();
app.use(express.json());

// Serve all static files (index.html, styles.css, etc.)
app.use(express.static(path.join(__dirname)));

// Route /api/chat → api/chat.js
app.post('/api/chat', (req, res) => {
  const handler = require('./api/chat');
  handler(req, res);
});

// Route POST /api/generate-proposal → api/generate-proposal.js
app.post('/api/generate-proposal', (req, res) => {
  const handler = require('./api/generate-proposal');
  handler(req, res);
});

// Catch-all for unknown /api/* routes
app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🌿  LifeWise running at http://localhost:${PORT}\n`);
});
