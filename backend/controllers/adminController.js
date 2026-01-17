const pool = require("../db");
const bcrypt = require("bcryptjs");

// ==================== ADMIN STATS ====================
exports.getStats = async (req, res) => {
  try {
    const [users] = await pool.execute(
      "SELECT COUNT(*) as count FROM users WHERE role != 'admin'"
    );
    const [donations] = await pool.execute(
      "SELECT COALESCE(SUM(CASE WHEN type='money' THEN amount ELSE 0 END), 0) as total FROM donations"
    );
    const [volunteers] = await pool.execute(
      "SELECT COUNT(*) as count FROM users WHERE role='volunteer'"
    );
    const [tasks] = await pool.execute(
      "SELECT COUNT(*) as count FROM tasks WHERE status='completed'"
    );
    const [events] = await pool.execute("SELECT COUNT(*) as count FROM events");
    const [hours] = await pool.execute(
      "SELECT COALESCE(SUM(hours), 0) as total FROM volunteer_hours"
    );

    return res.json({
      stats: {
        totalUsers: users[0].count,
        totalDonations: donations[0].total,
        totalVolunteers: volunteers[0].count,
        completedTasks: tasks[0].count,
        totalEvents: events[0].count,
        totalVolunteerHours: parseFloat(hours[0].total) || 0,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== NOTIFICATIONS ====================
exports.getNotifications = async (req, res) => {
  try {
    // Fetch recent activities from different tables
    const notifications = [];

    // Recent donations
    const [donations] = await pool.execute(
      `SELECT CONCAT(COALESCE(donor_name, 'Anonymous'), ' donated $', COALESCE(amount, 'items')) as message, 
              'donation' as type, created_at FROM donations ORDER BY created_at DESC LIMIT 5`
    );

    // Recent volunteer registrations
    const [volunteers] = await pool.execute(
      `SELECT CONCAT('New volunteer: ', name) as message, 'volunteer' as type, created_at 
       FROM users WHERE role='volunteer' ORDER BY created_at DESC LIMIT 5`
    );

    // Recent events
    const [events] = await pool.execute(
      `SELECT CONCAT('New event created: ', name) as message, 'event' as type, created_at 
       FROM events ORDER BY created_at DESC LIMIT 5`
    );

    // Recent tasks
    const [tasks] = await pool.execute(
      `SELECT CONCAT('New task: ', SUBSTRING(description, 1, 40), '...') as message, 'task' as type, created_at 
       FROM tasks ORDER BY created_at DESC LIMIT 5`
    );

    // Combine all and sort by date
    const allNotifications = [
      ...donations.map((d) => ({ ...d, type: "donation" })),
      ...volunteers.map((v) => ({ ...v, type: "volunteer" })),
      ...events.map((e) => ({ ...e, type: "event" })),
      ...tasks.map((t) => ({ ...t, type: "task" })),
    ];

    allNotifications.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    return res.json({ notifications: allNotifications.slice(0, 10) });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== VOLUNTEER MANAGEMENT ====================
exports.getVolunteers = async (req, res) => {
  try {
    const { status } = req.query;
    let query = `SELECT u.id, u.name, u.email, u.phone, u.address, u.status, u.created_at,
                 COUNT(DISTINCT t.id) as task_count,
                 COALESCE(SUM(vh.hours), 0) as total_hours
                 FROM users u
                 LEFT JOIN tasks t ON u.id = t.volunteer_id
                 LEFT JOIN volunteer_hours vh ON u.id = vh.volunteer_id
                 WHERE u.role = 'volunteer'`;

    if (status) {
      query += ` AND u.status = '${status}'`;
    }

    query += ` GROUP BY u.id ORDER BY u.created_at DESC`;

    const [rows] = await pool.execute(query);
    return res.json({ volunteers: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getVolunteerDetail = async (req, res) => {
  try {
    const { volunteerId } = req.params;
    const [volunteer] = await pool.execute(
      "SELECT * FROM users WHERE id = ? AND role = 'volunteer'",
      [volunteerId]
    );
    if (!volunteer.length)
      return res.status(404).json({ message: "Volunteer not found" });

    const [tasks] = await pool.execute(
      `SELECT id, description, event_id, status, priority, due_date, created_at
       FROM tasks WHERE volunteer_id = ?`,
      [volunteerId]
    );

    const [hours] = await pool.execute(
      `SELECT id, event_id, hours, date_worked, notes
       FROM volunteer_hours WHERE volunteer_id = ?`,
      [volunteerId]
    );

    const [certificates] = await pool.execute(
      "SELECT id, title, issue_date, status FROM certificates WHERE volunteer_id = ?",
      [volunteerId]
    );

    return res.json({
      volunteer: volunteer[0],
      tasks,
      hours,
      certificates,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.createVolunteer = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    // Generate default password if not provided
    const defaultPassword = password || "volunteer123";
    const hashed = await bcrypt.hash(defaultPassword, 10);
    await pool.execute(
      "INSERT INTO users (name, email, password, role, status, phone, address) VALUES (?, ?, ?, 'volunteer', 'active', ?, ?)",
      [name, email, hashed, phone || null, address || null]
    );

    return res.json({ message: "Volunteer created successfully" });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.editVolunteer = async (req, res) => {
  try {
    const { volunteerId } = req.params;
    const { name, email, phone, address, status } = req.body;

    await pool.execute(
      "UPDATE users SET name = ?, email = ?, phone = ?, address = ?, status = ? WHERE id = ?",
      [name, email, phone, address, status, volunteerId]
    );

    return res.json({ message: "Volunteer updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteVolunteer = async (req, res) => {
  try {
    const { volunteerId } = req.params;
    await pool.execute("DELETE FROM users WHERE id = ?", [volunteerId]);
    return res.json({ message: "Volunteer deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== TASK MANAGEMENT ====================
exports.getTasks = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT t.id, t.description, t.volunteer_id, u.name as volunteer_name,
              t.event_id, e.name as event_name, t.status, t.priority, t.due_date, t.created_at
       FROM tasks t
       LEFT JOIN users u ON t.volunteer_id = u.id
       LEFT JOIN events e ON t.event_id = e.id
       ORDER BY t.created_at DESC`
    );
    return res.json({ tasks: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { description, volunteer_id, event_id, priority, due_date } =
      req.body;
    if (!description) {
      return res.status(400).json({ message: "Task description required" });
    }

    await pool.execute(
      "INSERT INTO tasks (description, volunteer_id, event_id, priority, due_date, status) VALUES (?, ?, ?, ?, ?, 'pending')",
      [
        description,
        volunteer_id || null,
        event_id || null,
        priority || "medium",
        due_date || null,
      ]
    );

    return res.json({ message: "Task created successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.assignTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { volunteer_id } = req.body;

    await pool.execute("UPDATE tasks SET volunteer_id = ? WHERE id = ?", [
      volunteer_id,
      taskId,
    ]);

    return res.json({ message: "Task assigned successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const validStatuses = ["pending", "in-progress", "completed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    await pool.execute(
      "UPDATE tasks SET status = ?, updated_at = NOW() WHERE id = ?",
      [status, taskId]
    );

    return res.json({ message: "Task updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    await pool.execute("DELETE FROM tasks WHERE id = ?", [taskId]);
    return res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== DONATION MANAGEMENT ====================
exports.getDonations = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT d.id, d.user_id, u.name as donor_name, d.type, d.amount,
              d.event_id, e.name as event_name, d.anonymous, d.created_at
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

exports.createDonation = async (req, res) => {
  try {
    const { user_id, type, amount, event_id, anonymous } = req.body;
    if (!type) {
      return res.status(400).json({ message: "Donation type required" });
    }

    await pool.execute(
      "INSERT INTO donations (user_id, type, amount, event_id, anonymous) VALUES (?, ?, ?, ?, ?)",
      [user_id || null, type, amount || 0, event_id || null, anonymous ? 1 : 0]
    );

    return res.json({ message: "Donation recorded successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateDonation = async (req, res) => {
  try {
    const { donationId } = req.params;
    const { type, amount, event_id } = req.body;

    await pool.execute(
      "UPDATE donations SET type = ?, amount = ?, event_id = ? WHERE id = ?",
      [type, amount, event_id, donationId]
    );

    return res.json({ message: "Donation updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteDonation = async (req, res) => {
  try {
    const { donationId } = req.params;
    await pool.execute("DELETE FROM donations WHERE id = ?", [donationId]);
    return res.json({ message: "Donation deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== CERTIFICATE MANAGEMENT ====================
exports.getCertificates = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT c.id, c.volunteer_id, u.name as volunteer_name, c.title,
              c.description, c.issue_date, c.expiry_date, c.status
       FROM certificates c
       LEFT JOIN users u ON c.volunteer_id = u.id
       ORDER BY c.issue_date DESC`
    );
    return res.json({ certificates: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.issueCertificate = async (req, res) => {
  try {
    const { volunteer_id, title, description, expiry_date } = req.body;
    if (!volunteer_id || !title) {
      return res.status(400).json({ message: "Volunteer and title required" });
    }

    const certificate_number = `CERT-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    await pool.execute(
      `INSERT INTO certificates (volunteer_id, title, description, certificate_number, expiry_date)
       VALUES (?, ?, ?, ?, ?)`,
      [
        volunteer_id,
        title,
        description || null,
        certificate_number,
        expiry_date || null,
      ]
    );

    return res.json({
      message: "Certificate issued successfully",
      certificate_number,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.revokeCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;
    await pool.execute(
      "UPDATE certificates SET status = 'revoked' WHERE id = ?",
      [certificateId]
    );
    return res.json({ message: "Certificate revoked successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== VOLUNTEER HOURS ====================
exports.logVolunteerHours = async (req, res) => {
  try {
    const { volunteer_id, event_id, hours, date_worked, notes } = req.body;
    if (!volunteer_id || !hours) {
      return res.status(400).json({ message: "Volunteer and hours required" });
    }

    await pool.execute(
      `INSERT INTO volunteer_hours (volunteer_id, event_id, hours, date_worked, notes)
       VALUES (?, ?, ?, ?, ?)`,
      [
        volunteer_id,
        event_id || null,
        hours,
        date_worked || new Date().toISOString().split("T")[0],
        notes || null,
      ]
    );

    return res.json({ message: "Hours logged successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getVolunteerHours = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT vh.id, vh.volunteer_id, u.name as volunteer_name, vh.event_id,
              e.name as event_name, vh.hours, vh.date_worked, vh.notes
       FROM volunteer_hours vh
       LEFT JOIN users u ON vh.volunteer_id = u.id
       LEFT JOIN events e ON vh.event_id = e.id
       ORDER BY vh.date_worked DESC`
    );
    return res.json({ hours: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== EVENTS ====================
exports.getEvents = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, name as title, description, date, image,
              (SELECT COUNT(*) FROM tasks WHERE event_id = events.id) as task_count,
              (SELECT COUNT(*) FROM donations WHERE event_id = events.id) as donation_count
       FROM events
       ORDER BY date DESC`
    );
    return res.json({ events: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Event title required" });
    }

    await pool.execute(
      "INSERT INTO events (name, description, date) VALUES (?, ?, ?)",
      [title, description || "", date || new Date().toISOString()]
    );

    return res.json({ message: "Event created successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { title, description, date } = req.body;

    await pool.execute(
      "UPDATE events SET name = ?, description = ?, date = ? WHERE id = ?",
      [title, description, date, eventId]
    );

    return res.json({ message: "Event updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    await pool.execute("DELETE FROM events WHERE id = ?", [eventId]);
    return res.json({ message: "Event deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== REPORTS & ANALYTICS ====================
exports.getReport = async (req, res) => {
  try {
    const reportType = req.query.type || "summary";

    if (reportType === "volunteers") {
      const [data] = await pool.execute(
        `SELECT u.id, u.name, u.email, 
                COUNT(DISTINCT t.id) as tasks_assigned,
                COUNT(DISTINCT c.id) as certificates,
                COALESCE(SUM(vh.hours), 0) as total_hours
         FROM users u
         LEFT JOIN tasks t ON u.id = t.volunteer_id
         LEFT JOIN certificates c ON u.id = c.volunteer_id
         LEFT JOIN volunteer_hours vh ON u.id = vh.volunteer_id
         WHERE u.role = 'volunteer'
         GROUP BY u.id`
      );
      return res.json({ report: data });
    }

    if (reportType === "donations") {
      const [data] = await pool.execute(
        `SELECT d.type, COUNT(*) as count, COALESCE(SUM(d.amount), 0) as total_amount
         FROM donations d
         GROUP BY d.type`
      );
      return res.json({ report: data });
    }

    if (reportType === "tasks") {
      const [data] = await pool.execute(
        `SELECT status, COUNT(*) as count
         FROM tasks
         GROUP BY status`
      );
      return res.json({ report: data });
    }

    const [stats] = await pool.execute(
      `SELECT
        (SELECT COUNT(*) FROM users WHERE role='volunteer') as total_volunteers,
        (SELECT COUNT(*) FROM tasks) as total_tasks,
        (SELECT COUNT(*) FROM tasks WHERE status='completed') as completed_tasks,
        (SELECT COALESCE(SUM(amount), 0) FROM donations WHERE type='money') as total_donations,
        (SELECT COALESCE(SUM(hours), 0) FROM volunteer_hours) as total_volunteer_hours`
    );

    return res.json({ report: stats[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==================== SHELTER MANAGEMENT ====================
exports.getShelters = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, name, address, latitude, longitude, capacity, phone, status, created_at FROM shelters ORDER BY created_at DESC"
    );
    return res.json({ shelters: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.createShelter = async (req, res) => {
  try {
    const { name, address, latitude, longitude, capacity, phone, status } =
      req.body;

    if (!name || latitude === undefined || longitude === undefined) {
      return res
        .status(400)
        .json({ message: "Name and location are required" });
    }

    await pool.execute(
      "INSERT INTO shelters (name, address, latitude, longitude, capacity, phone, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        address || null,
        latitude,
        longitude,
        capacity || null,
        phone || null,
        status || "active",
      ]
    );

    return res.json({ message: "Shelter created successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.updateShelter = async (req, res) => {
  try {
    const { shelterId } = req.params;
    const { name, address, latitude, longitude, capacity, phone, status } =
      req.body;

    await pool.execute(
      "UPDATE shelters SET name = ?, address = ?, latitude = ?, longitude = ?, capacity = ?, phone = ?, status = ? WHERE id = ?",
      [name, address, latitude, longitude, capacity, phone, status, shelterId]
    );

    return res.json({ message: "Shelter updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.deleteShelter = async (req, res) => {
  try {
    const { shelterId } = req.params;
    await pool.execute("DELETE FROM shelters WHERE id = ?", [shelterId]);
    return res.json({ message: "Shelter deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
