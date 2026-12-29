const express = require("express");
const router = express.Router();

const {
  createTimesheet,
  getTimesheets,
  reviewTimesheet,
} = require("../controllers/timesheetController");

const { authenticate, authorize } = require("../middleware/authMiddleware");

router.use(authenticate);

router.post("/", authorize("ENGINEER"), createTimesheet);

router.get("/", authorize("ENGINEER", "ADMIN"), getTimesheets);

router.patch("/:id/review", authorize("ADMIN"), reviewTimesheet);

module.exports = router;
