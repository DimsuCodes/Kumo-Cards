import { Router } from 'express';
import User from '../models/User.js';
import { signToken } from '../utils/auth.js';

const router = Router();

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    // is this email already used? then tell them nicely to log in
    const existing = await User.findOne({ email: req.body.email });
    if (existing) {
      return res.status(400).json({ message: 'Kumo already knows this email! Try logging in.' });
    }

    const user = await User.create(req.body);
    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.status(400).json({ message: "Kumo can't find this user" });
  }

  const correctPw = await user.isCorrectPassword (req.body.password);

  if (!correctPw) {
    return res.status(400).json({ message: 'Wrong password!' });
  }

  const token = signToken(user);
  res.json({ token, user });
});

export default router;