import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// Add a trusted contact
router.post("/add", async (req, res) => {
  const { userId, name, email } = req.body;
  try {
    const contact = new Contact({ userId, name, email });
    await contact.save();
    res.json({ message: "Contact added successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all contacts for a user
router.get("/:userId", async (req, res) => {
  try {
    const contacts = await Contact.find({ userId: req.params.userId });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
