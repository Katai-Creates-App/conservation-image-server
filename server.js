const express = require('express');
const fileUpload = require('express-fileupload');
const cloudinary = require('cloudinary').v2;

const app = express();

// Middleware
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));

// Cloudinary config — REPLACE with your keys from cloudinary.com
cloudinary.config({
  cloud_name: 'dntkuqjl8',
  api_key: '588195978286322',
  api_secret: 'KTr59bWH3yWmwrAIEQeWxb_AJj0'
});

// Upload endpoint
app.post('/upload', async (req, res) => {
  try {
    if (!req.files || !req.files.photo) {
      return res.status(400).json({ error: 'No photo uploaded' });
    }

    const result = await cloudinary.uploader.upload(req.files.photo.tempFilePath, {
      folder: 'conservation-app'
    });

    res.json({
      success: true,
      url: result.secure_url
    });
  } catch (error) {
    console.error('Upload failed:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Test endpoint
app.get('/', (req, res) => {
  res.send('Conservation Image Upload Server Running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});