const asyncHandler = require('express-async-handler');

// @desc    Upload an image
// @route   POST /api/upload
// @access  Private
const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload a file');
  }

  res.json({
    message: 'Image uploaded successfully',
    image: `/uploads/${req.file.filename}`
  });
});

module.exports = {
  uploadImage
};