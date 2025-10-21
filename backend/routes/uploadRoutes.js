const express = require('express');
const router = express.Router();
const {
  uploadImage
} = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { convertToWebp } = require('../middleware/uploadMiddleware');
router.post('/', protect, upload.single('image'), convertToWebp, uploadImage);
module.exports = router;