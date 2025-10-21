const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new admin (one-time setup)
// @route   POST /api/users/register
// @access  Public (could restrict later)
const registerUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }
  const user = await User.create({ email, password, isAdmin: true });
  res.status(201).json({
    _id: user._id,
    email: user.email,
    isAdmin: user.isAdmin,
    token: generateToken(user._id)
  });
});

module.exports = {
  loginUser,
  registerUser
};

// Dev-only helper to (re)create the admin user with provided credentials
// @route   POST /api/users/ensure-admin
// @access  Public in development only
const ensureAdminDev = async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      res.status(403);
      throw new Error('Not allowed in production');
    }
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }
    let user = await User.findOne({ email });
    if (user) {
      user.password = password;
      user.isAdmin = true;
      await user.save();
    } else {
      user = await User.create({ email, password, isAdmin: true });
    }
    res.json({
      _id: user._id,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({ message: err.message });
  }
};

module.exports.ensureAdminDev = ensureAdminDev;