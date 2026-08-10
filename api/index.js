let app;
try {
  app = require('../server/index.js');
  // Add a global error handler to the loaded app
  app.use((err, req, res, next) => {
    console.error('Express Global Error:', err);
    res.status(500).json({ error: err.message || 'Unknown Server Error' });
  });
} catch (err) {
  const express = require('express');
  app = express();
  app.all('*', (req, res) => {
    res.status(500).json({ error: `Init Error: ${err.message}` });
  });
}
module.exports = app;
