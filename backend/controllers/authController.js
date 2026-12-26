const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByEmail, findUserById, createUser } = require('../models/userModel');

const VALID_ROLES = ['job_seeker', 'recruiter'];

async function register(req, res) {
  const { username, email, password, role } = req.body || {};

  const cleanUsername = String(username || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');
  const cleanRole = String(role || '').trim().toLowerCase();

  if (!cleanUsername || !cleanEmail || !cleanPassword || !cleanRole) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  if (!VALID_ROLES.includes(cleanRole)) {
    return res
      .status(400)
      .json({ error: 'Role must be job_seeker or recruiter.' });
  }

  if (cleanPassword.length < 6) {
    return res
      .status(400)
      .json({ error: 'Password must be at least 6 characters.' });
  }

  try {
    const existingUser = await findUserByEmail(cleanEmail);
    if (existingUser) {
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);
    const userId = await createUser({
      username: cleanUsername,
      email: cleanEmail,
      password: hashedPassword,
      role: cleanRole,
    });

    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        id: userId,
        username: cleanUsername,
        email: cleanEmail,
        role: cleanRole,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body || {};

  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');

  if (!cleanEmail || !cleanPassword) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const user = await findUserByEmail(cleanEmail);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(cleanPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function getMe(req, res) {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

module.exports = { register, login, getMe };
