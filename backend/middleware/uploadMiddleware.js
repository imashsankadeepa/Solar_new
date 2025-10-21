const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Save temporary filename; we'll convert to .webp in a post-process
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Accept only image files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only image files are allowed'), false);
};

const upload = multer({ storage, fileFilter });

// Middleware to convert uploaded image to WebP and update req.file
const convertToWebp = async (req, res, next) => {
  try {
    if (!req.file) return next();
    const originalPath = req.file.path;
    const webpFilename = path.basename(originalPath, path.extname(originalPath)) + '.webp';
    const webpPath = path.join(path.dirname(originalPath), webpFilename);
    await sharp(originalPath).webp({ quality: 80 }).toFile(webpPath);
    fs.unlinkSync(originalPath);
    req.file.filename = webpFilename;
    req.file.path = webpPath;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = upload;
module.exports.convertToWebp = convertToWebp;
