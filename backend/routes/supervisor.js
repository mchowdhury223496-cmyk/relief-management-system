const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const supCtrl = require("../controllers/supervisorController");

// Supervisor: manage events and donations
router.get("/events", authenticateToken, authorizeRoles("supervisor"), supCtrl.getEvents);
router.post("/events", authenticateToken, authorizeRoles("supervisor"), supCtrl.createEvent);
router.get("/donations", authenticateToken, authorizeRoles("supervisor"), supCtrl.getDonations);
router.post(
  "/allocate-donation",
  authenticateToken,
  authorizeRoles("supervisor"),
  supCtrl.allocateDonation
);

module.exports = router;
