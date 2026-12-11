const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// TODO: Connect to actual database
// Mock users for development
const mockUsers = {
  'director': { id: '1', username: 'director', password: 'password123', name: 'John Director', role: 'DIRECTOR' },
  'admin': { id: '2', username: 'admin', password: 'password123', name: 'Admin User', role: 'ADMIN' },
  'hr': { id: '3', username: 'hr', password: 'password123', name: 'HR Staff', role: 'HR_STAFF' },
  'finance': { id: '4', username: 'finance', password: 'password123', name: 'Finance Manager', role: 'FINANCE' },
};

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // TODO: Query database for user
    const user = mockUsers[username];

    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
        email: `${user.username}@example.com`,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Refresh token endpoint
router.post('/refresh', (req, res) => {
  try {
    const { refreshToken } = req.body;

    // TODO: Verify refresh token and generate new access token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const newToken = jwt.sign(
      { id: decoded.id, username: decoded.username, role: decoded.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({ token: newToken });
  } catch (error) {
    res.status(401).json({ error: 'Token refresh failed' });
  }
});

module.exports = router;
