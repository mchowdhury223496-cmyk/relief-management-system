const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const adminCtrl = require("../controllers/adminController");

// ======== STATS & DASHBOARD ========
router.get(
  "/stats",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getStats
);
router.get(
  "/report",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getReport
);
router.get(
  "/notifications",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getNotifications
);

// ======== VOLUNTEER MANAGEMENT ========
router.get(
  "/volunteers",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getVolunteers
);
router.get(
  "/volunteers/:volunteerId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getVolunteerDetail
);
router.post(
  "/volunteers",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.createVolunteer
);
router.put(
  "/volunteers/:volunteerId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.editVolunteer
);
router.patch(
  "/volunteers/:volunteerId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.editVolunteer
);
router.delete(
  "/volunteers/:volunteerId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.deleteVolunteer
);

// ======== TASK MANAGEMENT ========
router.get(
  "/tasks",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getTasks
);
router.post(
  "/tasks",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.createTask
);
router.put(
  "/tasks/:taskId/assign",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.assignTask
);
router.put(
  "/tasks/:taskId/status",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.updateTaskStatus
);
router.delete(
  "/tasks/:taskId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.deleteTask
);

// ======== DONATION MANAGEMENT ========
router.get(
  "/donations",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getDonations
);
router.post(
  "/donations",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.createDonation
);
router.put(
  "/donations/:donationId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.updateDonation
);
router.delete(
  "/donations/:donationId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.deleteDonation
);

// ======== CERTIFICATE MANAGEMENT ========
router.get(
  "/certificates",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getCertificates
);
router.post(
  "/certificates",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.issueCertificate
);
router.put(
  "/certificates/:certificateId/revoke",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.revokeCertificate
);

// ======== VOLUNTEER HOURS ========
router.get(
  "/hours",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getVolunteerHours
);
router.post(
  "/hours",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.logVolunteerHours
);

// ======== EVENT MANAGEMENT ========
router.get(
  "/events",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getEvents
);
router.post(
  "/events",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.createEvent
);
router.put(
  "/events/:eventId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.updateEvent
);
router.delete(
  "/events/:eventId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.deleteEvent
);

// ======== SHELTER MANAGEMENT ========
router.get(
  "/shelters",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.getShelters
);
router.post(
  "/shelters",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.createShelter
);
router.put(
  "/shelters/:shelterId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.updateShelter
);
router.delete(
  "/shelters/:shelterId",
  authenticateToken,
  authorizeRoles("admin"),
  adminCtrl.deleteShelter
);

module.exports = router;
