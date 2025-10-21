const asyncHandler = require('express-async-handler');

// Auth disabled: allow all requests through
const protect = asyncHandler(async (req, res, next) => {
  next();
});

module.exports = {
  protect
};