import nodemailer from 'nodemailer';
import User from '../models/User.js';
import Contact from '../models/Contact.js';

export const sendAlert = async (req, res) => {
  try {
    const { latitude, longitude, userId } = req.body;

    if (!userId) return res.status(400).json({ success: false, message: 'User not logged in' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const contacts = await Contact.find({ userId });
    if (!contacts.length)
      return res.status(404).json({ success: false, message: 'No contacts found' });

    // ✅ Create mail transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const emailList = contacts.map((c) => c.email);

    const message = {
      from: process.env.EMAIL_USER,
      to: emailList, // ✅ send to all contacts
      subject: '🚨 Emergency Alert!',
      text: `🚨 Emergency Alert from ${user.name}!
Location: https://maps.google.com/?q=${latitude},${longitude}`
    };

    await transporter.sendMail(message);

    // ✅ Save alert history in user model
    user.alerts.push({
      location: `https://maps.google.com/?q=${latitude},${longitude}`,
      contactsNotified: contacts.map((c) => c.name)
    });
    await user.save();

    res.json({ success: true, message: 'Alerts sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error sending alert' });
  }
};
