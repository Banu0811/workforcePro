const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const pool = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const timesheetRoutes = require("./src/routes/timesheetRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");
const assignmentRoutes = require("./src/routes/assignmentRoutes");
const app = express();
app.use(
  cors({
    origin: "http://localhost:4200",
    credentials: true,
  }),
);

app.use(express.json());

app.use(
  session({
    name: "workforce.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/timesheets", timesheetRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/assignments", assignmentRoutes);

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS database_connected");

    res.json({
      success: true,
      message: "Workforce API is running",
      database: rows[0].database_connected === 1 ? "Connected" : "Disconnected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
