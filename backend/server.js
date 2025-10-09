import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'path';
import multer from 'multer';

import alertRoutes from './routes/alertRoutes.js';
import userRoutes from './routes/userRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import User from './models/User.js'; // ✅ Make sure this path matches your model file

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// ✅ Create uploads folder if it doesn’t exist
import fs from 'fs';
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

// ✅ Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ✅ Serve uploaded images
app.use('/uploads', express.static('uploads'));

// ✅ Profile picture upload route
app.post('/api/users/upload/:id', upload.single('profilePic'), async (req, res) => {
    try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { profilePic: `/uploads/${req.file.filename}` },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, path: user.profilePic });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
});

// ✅ Main routes
app.use('/api/alert', alertRoutes);
app.use('/api/users', userRoutes);
app.use('/api/contacts', contactRoutes);

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// ✅ Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
