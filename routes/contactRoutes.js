const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// Create a contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, subject and message are required."
      });
    }

    const contact = await Contact.create({ name, email, subject, message });

    return res.status(201).json({
      success: true,
      message: "Contact message created successfully.",
      data: { id: contact._id }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not save contact message."
    });
  }
});

// Read all contact messages
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json({ success: true, data: contacts });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not retrieve contact messages."
    });
  }
});

// Read one contact message
router.get("/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found."
      });
    }

    return res.json({ success: true, data: contact });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid contact ID."
    });
  }
});

// Update a contact message
router.put("/:id", async (req, res) => {
  try {
    const allowedFields = ["name", "email", "subject", "message", "status"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found."
      });
    }

    return res.json({
      success: true,
      message: "Contact message updated successfully.",
      data: contact
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Could not update contact message."
    });
  }
});

// Delete a contact message
router.delete("/:id", async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found."
      });
    }

    return res.json({
      success: true,
      message: "Contact message deleted successfully."
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid contact ID."
    });
  }
});

module.exports = router;
