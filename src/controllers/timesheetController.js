const pool = require("../config/db");

// Engineer: submit a timesheet
async function createTimesheet(req, res) {
  const {
    projectId,
    siteId,
    workDate,
    workingHours,
    overtimeHours = 0,
    notes = "",
  } = req.body;

  const engineerId = req.session.user.id;

  if (
    !projectId ||
    !siteId ||
    !workDate ||
    !Number.isFinite(Number(workingHours)) ||
    !Number.isFinite(Number(overtimeHours)) ||
    Number(workingHours) <= 0 ||
    Number(overtimeHours) < 0 ||
    Number(workingHours) + Number(overtimeHours) > 24
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid timesheet details",
    });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [assignments] = await connection.execute(
      `SELECT id FROM assignments
             WHERE engineer_id = ?
               AND project_id = ?
               AND site_id = ?`,
      [engineerId, projectId, siteId],
    );

    if (!assignments.length) {
      await connection.rollback();
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this project and site",
      });
    }

    const [existing] = await connection.execute(
      `SELECT id FROM timesheets
             WHERE engineer_id = ? AND work_date = ?
               AND project_id = ? AND site_id = ?`,
      [engineerId, workDate, projectId, siteId],
    );

    if (existing.length) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: "A timesheet already exists for this project and date",
      });
    }

    const [result] = await connection.execute(
      `INSERT INTO timesheets
             (engineer_id, project_id, site_id, work_date,
              working_hours, overtime_hours, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        engineerId,
        projectId,
        siteId,
        workDate,
        workingHours,
        overtimeHours,
        notes,
      ],
    );

    await connection.commit();

    res.status(201).json({
      success: true,
      message: "Timesheet submitted successfully",
      timesheetId: result.insertId,
    });
  } catch (error) {
    await connection.rollback();
    console.error("Timesheet submission error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to submit timesheet",
    });
  } finally {
    connection.release();
  }
}

// Engineer: see own timesheets; Admin: see all timesheets
async function getTimesheets(req, res) {
  try {
    const { status } = req.query;

    const conditions = [];
    const values = [];

    if (req.session.user.role === "ENGINEER") {
      conditions.push("t.engineer_id = ?");
      values.push(req.session.user.id);
    }

    if (status) {
      const allowedStatuses = ["PENDING", "APPROVED", "REJECTED"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status filter",
        });
      }

      conditions.push("t.status = ?");
      values.push(status);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [rows] = await pool.execute(
      `SELECT
                t.id,
                u.name AS engineer_name,
                p.project_name,
                s.site_name,
                t.work_date,
                t.working_hours,
                t.overtime_hours,
                t.notes,
                t.status,
                t.created_at
             FROM timesheets t
             JOIN users u ON u.id = t.engineer_id
             JOIN projects p ON p.id = t.project_id
             JOIN sites s ON s.id = t.site_id
             ${where}
             ORDER BY t.work_date DESC, t.id DESC`,
      values,
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Get timesheets error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve timesheets",
    });
  }
}

// Admin: approve or reject a timesheet
async function reviewTimesheet(req, res) {
  const { action, comments = "" } = req.body;
  const timesheetId = Number(req.params.id);
  const adminId = req.session.user.id;

  if (
    !Number.isInteger(timesheetId) ||
    timesheetId <= 0 ||
    !["APPROVED", "REJECTED"].includes(action)
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid review request",
    });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT id, engineer_id, status
             FROM timesheets
             WHERE id = ?
             FOR UPDATE`,
      [timesheetId],
    );

    if (!rows.length) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Timesheet not found",
      });
    }

    const timesheet = rows[0];

    if (timesheet.engineer_id === adminId) {
      await connection.rollback();

      return res.status(403).json({
        success: false,
        message: "You cannot review your own timesheet",
      });
    }

    if (timesheet.status !== "PENDING") {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message: "This timesheet has already been reviewed",
      });
    }

    await connection.execute(`UPDATE timesheets SET status = ? WHERE id = ?`, [
      action,
      timesheetId,
    ]);

    await connection.execute(
      `INSERT INTO timesheet_approvals
             (timesheet_id, admin_id, action, comments)
             VALUES (?, ?, ?, ?)`,
      [timesheetId, adminId, action, comments],
    );

    await connection.commit();

    res.json({
      success: true,
      message: `Timesheet ${action.toLowerCase()} successfully`,
    });
  } catch (error) {
    await connection.rollback();
    console.error("Review error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to review timesheet",
    });
  } finally {
    connection.release();
  }
}

module.exports = {
  createTimesheet,
  getTimesheets,
  reviewTimesheet,
};
