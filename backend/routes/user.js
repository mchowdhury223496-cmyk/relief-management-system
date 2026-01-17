const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const userCtrl = require("../controllers/userController");

// Get donations for authenticated user
router.get("/donations", authenticateToken, authorizeRoles("user"), userCtrl.getDonations);
// Create a donation
router.post("/donations", authenticateToken, authorizeRoles("user"), userCtrl.createDonation);
// Get user profile
router.get("/profile", authenticateToken, authorizeRoles("user"), userCtrl.getProfile);
// Update user profile
router.put("/profile", authenticateToken, authorizeRoles("user"), userCtrl.updateProfile);
// Get notifications
router.get("/notifications", authenticateToken, authorizeRoles("user"), userCtrl.getNotifications);
// Mark notification as read
router.put("/notifications/:id/read", authenticateToken, authorizeRoles("user"), userCtrl.markNotificationRead);
// Submit feedback
router.post("/feedback", authenticateToken, authorizeRoles("user"), userCtrl.submitFeedback);
// Get overview stats
router.get("/overview", authenticateToken, authorizeRoles("user"), userCtrl.getOverview);

module.exports = router;
