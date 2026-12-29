const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controllers/dashboardController");

const { authenticate, authorize } = require("../middleware/authMiddleware");

router.get("/", authenticate, authorize("ADMIN"), getDashboard);

module.exports = router;
