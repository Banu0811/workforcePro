const pool = require("../config/db");

// Engineer: retrieve assigned projects and sites
async function getMyAssignments(req, res) {
  try {
    const engineerId = req.session.user.id;

    const [rows] = await pool.execute(
      `SELECT
          a.id AS assignment_id,
          p.id AS project_id,
          p.project_name,
          s.id AS site_id,
          s.site_name
       FROM assignments a
       JOIN projects p ON p.id = a.project_id
       JOIN sites s ON s.id = a.site_id
       WHERE a.engineer_id = ?
       ORDER BY p.project_name, s.site_name`,
      [engineerId],
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get assignments error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve assigned projects",
    });
  }
}

module.exports = {
  getMyAssignments,
};
