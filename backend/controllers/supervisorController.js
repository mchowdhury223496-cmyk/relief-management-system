/**
 * Supervisor controller: manage events, view donations, allocate donations
 */
const pool = require("../db");

// Get all events
exports.getEvents = async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM events ORDER BY date DESC");
    return res.json({ events: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Create a new event
exports.createEvent = async (req, res) => {
  try {
    const { name, description, date, image } = req.body;
    if (!name || !date) return res.status(400).json({ message: "Missing event fields" });

    await pool.execute("INSERT INTO events (name, description, date, image) VALUES (?, ?, ?, ?)", [
      name,
      description || "",
      date,
      image || null,
    ]);

    return res.json({ message: "Event created" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get all donations
exports.getDonations = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT d.id, d.user_id, u.name as user_name, d.event_id, e.name as event_name, d.type, d.amount, d.anonymous, d.created_at
       FROM donations d
       LEFT JOIN users u ON d.user_id = u.id
       LEFT JOIN events e ON d.event_id = e.id
       ORDER BY d.created_at DESC`
    );
    return res.json({ donations: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Allocate a donation to an event or volunteer (simple allocation table)
exports.allocateDonation = async (req, res) => {
  try {
    const { donation_id, volunteer_id, event_id } = req.body;
    if (!donation_id) return res.status(400).json({ message: "donation_id required" });

    await pool.execute(
      "INSERT INTO allocations (donation_id, volunteer_id, event_id, allocated_by) VALUES (?, ?, ?, ?)",
      [donation_id, volunteer_id || null, event_id || null, req.user.id]
    );

    return res.json({ message: "Donation allocated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
