const pool = require("../config/db");
const bcrypt = require("bcrypt");

async function seedDatabase() {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const users = [
      ["Admin User", "admin@workforce.demo", "Admin@12345", "ADMIN"],
      ["John Engineer", "john@workforce.demo", "Engineer@12345", "ENGINEER"],
      ["David Engineer", "david@workforce.demo", "Engineer@12345", "ENGINEER"],
    ];

    for (const [name, email, password, role] of users) {
      const hash = await bcrypt.hash(password, 12);

      await connection.execute(
        `INSERT INTO users (name, email, password, role)
                 VALUES (?, ?, ?, ?)`,
        [name, email, hash, role],
      );
    }

    const [admin] = await connection.execute(
      "SELECT id FROM users WHERE email = ?",
      ["admin@workforce.demo"],
    );

    const [john] = await connection.execute(
      "SELECT id FROM users WHERE email = ?",
      ["john@workforce.demo"],
    );

    const [david] = await connection.execute(
      "SELECT id FROM users WHERE email = ?",
      ["david@workforce.demo"],
    );

    const [p1] = await connection.execute(
      "INSERT INTO projects (project_name, description) VALUES (?, ?)",
      ["Office Renovation", "Commercial office renovation project"],
    );

    const [p2] = await connection.execute(
      "INSERT INTO projects (project_name, description) VALUES (?, ?)",
      ["Warehouse Construction", "Warehouse development project"],
    );

    const [s1] = await connection.execute(
      "INSERT INTO sites (project_id, site_name, location) VALUES (?, ?, ?)",
      [p1.insertId, "London Office", "London, UK"],
    );

    const [s2] = await connection.execute(
      "INSERT INTO sites (project_id, site_name, location) VALUES (?, ?, ?)",
      [p2.insertId, "Manchester Warehouse", "Manchester, UK"],
    );

    const [s3] = await connection.execute(
      "INSERT INTO sites (project_id, site_name, location) VALUES (?, ?, ?)",
      [p2.insertId, "Birmingham Warehouse", "Birmingham, UK"],
    );

    await connection.execute(
      `INSERT INTO assignments
             (engineer_id, project_id, site_id, daily_rate, overtime_rate)
             VALUES (?, ?, ?, ?, ?), (?, ?, ?, ?, ?)`,
      [
        john[0].id,
        p1.insertId,
        s1.insertId,
        180,
        30,
        david[0].id,
        p2.insertId,
        s2.insertId,
        200,
        35,
      ],
    );

    await connection.commit();

    console.log("Demo data inserted successfully.");
    console.log("Admin:", "admin@workforce.demo");
    console.log("Engineer:", "john@workforce.demo");
  } catch (error) {
    await connection.rollback();
    console.error("Seeding failed:", error.message);
  } finally {
    connection.release();
    await pool.end();
  }
}

seedDatabase();
