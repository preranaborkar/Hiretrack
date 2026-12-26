const db = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function findUserById(id) {
  const [rows] = await db.query(
    'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
}

async function createUser({ username, email, password, role }) {
  const [result] = await db.query(
    'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
    [username, email, password, role]
  );
  return result.insertId;
}

module.exports = { findUserByEmail, findUserById, createUser };
