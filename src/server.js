const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Simulate unpredictable network latency: 100–800ms random delay
app.use('/api', (req, res, next) => {
  const delay = Math.random() * 1000;
  setTimeout(next, delay);
});

// Simulate transient server failures: 40% of requests fail with 500
app.use('/api', (req, res, next) => {
  if (Math.random() < 0.4) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
  next();
});

app.get('/api/echo', (req, res) => {
  const query = req.query.q || '';
  const timestamp = new Date().toISOString();
  
  res.json({
    query,
    timestamp
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
