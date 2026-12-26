const express = require('express');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.json({ message: 'Job Tracker backend is running!' });
});



app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  db.query('SELECT 1')
    .then(() => console.log('Connected to MySQL database!'))
    .catch((err) => console.error('MySQL connection error:', err.message));
});
