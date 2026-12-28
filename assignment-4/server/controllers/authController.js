const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const EMAIL = /^[\w.%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const SALT_ROUNDS = 10;

// Only accept real strings, so objects like { "$ne": null } never reach the database
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// The token proves who the user is. It never contains the password.
const signToken = (user) =>
  jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

const publicUser = ({ id, name, email }) => ({ id, name, email });

// POST /api/auth/register
const register = async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (name.length < 3) return res.status(400).json({ error: 'Name must be at least 3 characters.' });
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  // bcrypt only reads the first 72 bytes of a password
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: 'Password must be 8 to 72 characters.' });
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json({ data: { token: signToken(user), user: publicUser(user) } });
  } catch (error) {
    // 11000 = the unique index on email was violated
    if (error.code === 11000) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    throw error;
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = await User.findOne({ email });
  const matches = user && (await bcrypt.compare(password, user.passwordHash));
  // Same message for both cases, so nobody can find out which emails are registered here
  if (!matches) return res.status(401).json({ error: 'Invalid email or password.' });

  res.status(200).json({ data: { token: signToken(user), user: publicUser(user) } });
};

module.exports = { register, login };
