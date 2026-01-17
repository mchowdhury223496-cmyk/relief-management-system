const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const volCtrl = require("../controllers/volunteerController");

// Volunteer: view tasks and update task status
router.get("/tasks", authenticateToken, authorizeRoles("volunteer"), volCtrl.getTasks);
router.put("/tasks/:id", authenticateToken, authorizeRoles("volunteer"), volCtrl.updateTask);

module.exports = router;
