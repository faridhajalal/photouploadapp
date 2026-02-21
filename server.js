const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');

const Media = require('./models/Media');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ✅ MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/photoapp')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

// ✅ Multer Storage Setup
const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// ✅ Upload API
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const media = new Media({
      filename: req.file.filename,
      path: req.file.path
    });

    await media.save();

    res.json({ message: 'File uploaded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get Files API
app.get('/files', async (req, res) => {
  const files = await Media.find();
  res.json(files);
});

// ✅ Start Server
app.listen(5000, () => console.log('🚀 Server running on port 5000'));