/**
 * Volunteer controller: task management
 */
const pool = require("../db");

// Get tasks assigned to the authenticated volunteer
exports.getTasks = async (req, res) => {
  try {
    const volunteerId = req.user.id;
    const [rows] = await pool.execute(
      `SELECT t.id, t.description, t.status, t.event_id, e.name as event_name
       FROM tasks t
       LEFT JOIN events e ON t.event_id = e.id
       WHERE t.volunteer_id = ?
       ORDER BY t.id DESC`,
      [volunteerId]
    );
    return res.json({ tasks: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Update task status (volunteer marks as done/in-progress)
exports.updateTask = async (req, res) => {
  try {
    const volunteerId = req.user.id;
    const taskId = req.params.id;
    const { status } = req.body;
    // Ensure the task belongs to the volunteer
    const [rows] = await pool.execute("SELECT id FROM tasks WHERE id = ? AND volunteer_id = ?", [taskId, volunteerId]);
    if (!rows.length) return res.status(403).json({ message: "Not allowed to modify this task" });

    await pool.execute("UPDATE tasks SET status = ? WHERE id = ?", [status || "done", taskId]);
    return res.json({ message: "Task updated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
