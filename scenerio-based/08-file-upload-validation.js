/*
QUESTION:

Your application allows users to upload profile images and
documents.

Recently, users started uploading very large files and files
with executable extensions, creating storage and security risks.

How would you validate uploaded files before accepting them?

INTERVIEW ANSWER:

I would use Multer middleware to handle file uploads and
validate file size, MIME type, and allowed extensions.
I would also generate safe filenames and avoid trusting
the original filename supplied by the user.
*/

const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

const storage = multer.diskStorage({
  destination: 'uploads/',

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,

  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB
  },

  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png'];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG and PNG images are allowed'));
    }
  },
});

app.post('/upload', upload.single('profileImage'), (req, res) => {
  res.json({
    message: 'File uploaded successfully',
    filename: req.file.filename,
  });
});

app.listen(5000);
