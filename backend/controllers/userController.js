/**
 * User controller: donations endpoints
 */
const pool = require("../db");

// Get donations for the authenticated user
exports.getDonations = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.execute(
      `SELECT d.id, d.type, d.amount, d.anonymous, d.event_id, e.name as event_name, d.created_at
       FROM donations d
       LEFT JOIN events e ON d.event_id = e.id
       WHERE d.user_id = ?
       ORDER BY d.created_at DESC`,
      [userId]
    );
    return res.json({ donations: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Create a donation for the authenticated user
exports.createDonation = async (req, res) => {
  try {
    const userId = req.user.id;
    const { event_id, type, amount, anonymous } = req.body;
    if (!type) return res.status(400).json({ message: "Donation type required" });

    await pool.execute(
      "INSERT INTO donations (user_id, event_id, type, amount, anonymous) VALUES (?, ?, ?, ?, ?)",
      [userId, event_id || null, type, amount || 0, anonymous ? 1 : 0]
    );

    return res.json({ message: "Donation recorded" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.execute("SELECT id, name, email, role FROM users WHERE id = ?", [userId]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    return res.json({ user: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email } = req.body;
    await pool.execute("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, userId]);
    return res.json({ message: "Profile updated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get notifications for user
exports.getNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.execute("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC", [userId]);
    return res.json({ notifications: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Mark notification as read
exports.markNotificationRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    await pool.execute("UPDATE notifications SET read_status = 1 WHERE id = ? AND user_id = ?", [id, userId]);
    return res.json({ message: "Notification marked as read" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Submit feedback
exports.submitFeedback = async (req, res) => {
  try {
    const userId = req.user.id;
    const { subject, message } = req.body;
    await pool.execute("INSERT INTO feedback (user_id, subject, message) VALUES (?, ?, ?)", [userId, subject, message]);
    return res.json({ message: "Feedback submitted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Get overview stats
exports.getOverview = async (req, res) => {
  try {
    const userId = req.user.id;
    // Total donations
    const [donations] = await pool.execute("SELECT SUM(amount) as total FROM donations WHERE user_id = ? AND type = 'money'", [userId]);
    const totalDonations = donations[0].total || 0;
    // Active events (ongoing, assuming current date)
    const [activeEvents] = await pool.execute("SELECT COUNT(*) as count FROM events WHERE date >= NOW()");
    const activeEventsCount = activeEvents[0].count;
    // Recent activity: last 5 donations
    const [recent] = await pool.execute("SELECT type, amount, created_at FROM donations WHERE user_id = ? ORDER BY created_at DESC LIMIT 5", [userId]);
    return res.json({
      totalDonations,
      activeEvents: activeEventsCount,
      recentActivity: recent
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
