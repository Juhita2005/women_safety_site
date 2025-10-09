import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  profilePic: {
    type: String,
    default: '/uploads/default.png'
  },
  alerts: [
    {
      sentAt: { type: Date, default: Date.now },
      location: String,
      contactsNotified: [String]
    }
  ]
});

export default mongoose.model('User', userSchema);
