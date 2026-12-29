const express = require("express");
const router = express.Router();

const { getMyAssignments } = require("../controllers/assignmentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

router.get("/my", authenticate, authorize("ENGINEER"), getMyAssignments);

module.exports = router;
