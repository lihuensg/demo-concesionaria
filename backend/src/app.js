const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'Demo Concesionaria API running',
    timestamp: new Date().toISOString(),
  });
});

app.use((error, req, res, next) => {
  console.error(error);

  return res.status(500).json({
    message: 'Internal server error',
  });
});

module.exports = app;