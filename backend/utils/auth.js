import jwt from 'jsonwebtoken';
import { readData } from './storage.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

export function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token' });
  }

  // Verify user still exists
  const users = readData('users');
  const user = users.find(u => u.id === decoded.userId);
  if (!user) {
    return res.status(403).json({ success: false, message: 'User not found' });
  }

  req.user = user;
  next();
}

export function isVerifiedUser(user) {
  return user.isVerified === true;
}
