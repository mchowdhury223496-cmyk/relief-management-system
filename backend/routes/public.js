const express = require("express");
const router = express.Router();
const pool = require("../db");

// Public: list events (no auth required)
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM events ORDER BY date DESC"
    );
    return res.json({ events: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Public: volunteer join request
router.post("/volunteers/request", async (req, res) => {
  try {
    const { name, email, phone, address, reason } = req.body;

    if (!name || !email || !phone) {
      return res
        .status(400)
        .json({ message: "Name, email, and phone are required" });
    }

    // Check if email already exists
    const [existing] = await pool.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );
    if (existing.length) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Create user with pending status
    const defaultPassword = "volunteer123";
    const bcrypt = require("bcryptjs");
    const hashed = await bcrypt.hash(defaultPassword, 10);

    await pool.execute(
      "INSERT INTO users (name, email, password, phone, address, role, status) VALUES (?, ?, ?, ?, ?, 'volunteer', 'pending')",
      [name, email, hashed, phone, address || null]
    );

    return res.json({ message: "Request submitted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
