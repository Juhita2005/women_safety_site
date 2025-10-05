import nodemailer from 'nodemailer';
import Contact from '../models/Contact.js';
import User from '../models/User.js';

export const sendAlert = async (req, res) => {
  const { userId, latitude, longitude } = req.body;

  const user = await User.findById(userId);
  const contacts = await Contact.find({ userId });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const locationURL = `https://www.google.com/maps?q=${latitude},${longitude}`;

  for (let contact of contacts) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: contact.email,
      subject: '🚨 Emergency Alert!',
      text: `${user.name} is in danger!\nLocation: ${locationURL}`
    };
    await transporter.sendMail(mailOptions);
  }

  res.json({ message: 'Alerts sent successfully!' });
};
