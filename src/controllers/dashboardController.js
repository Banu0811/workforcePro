const pool = require("../config/db");

async function getDashboard(req, res) {
  try {
    const [[engineers]] = await pool.execute(
      `SELECT COUNT(*) AS total
             FROM users
             WHERE role = 'ENGINEER' AND status = 'ACTIVE'`,
    );

    const [[projects]] = await pool.execute(
      `SELECT COUNT(*) AS total
             FROM projects
             WHERE status = 'ACTIVE'`,
    );

    const [[pending]] = await pool.execute(
      `SELECT COUNT(*) AS total
             FROM timesheets
             WHERE status = 'PENDING'`,
    );

    const [[labour]] = await pool.execute(
      `SELECT COALESCE(
                SUM(a.daily_rate + (t.overtime_hours * a.overtime_rate)),
                0
             ) AS total
             FROM timesheets t
             JOIN assignments a
               ON a.engineer_id = t.engineer_id
              AND a.project_id = t.project_id
              AND a.site_id = t.site_id
             WHERE t.status = 'APPROVED'`,
    );

    res.json({
      success: true,
      summary: {
        totalEngineers: engineers.total,
        activeProjects: projects.total,
        pendingApprovals: pending.total,
        approvedLabourCost: Number(labour.total),
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard",
    });
  }
}

module.exports = { getDashboard };
