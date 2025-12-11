const express = require('express');

const app = express();
app.use(express.json());

// Test endpoint for register feature
app.post('/api/requests', (req, res) => {
  // Implementation included in main branch
  res.status(201).json({ message: 'Feature branch for request registration' });
});

module.exports = app;
