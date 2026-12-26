const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);


console.log(
  'Routes file:', require.resolve('./routes/authRoutes'),
  authRoutes.stack.map(layer => layer.route?.path)
);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  db.query('SELECT 1')
    .then(() => console.log('Connected to MySQL database!'))
    .catch((err) => console.error('MySQL connection error:', err.message));
});
