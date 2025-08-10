const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "5599",
  database: "college_results",
});

// Check DB connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
    connection.release();
  }
});

// ✅ Use correct column name: roll_no (not roll_number)
app.post("/api/results", (req, res) => {
  const rollNumber = req.body.rollNumber;

  if (!rollNumber) {
    return res.status(400).json({ error: "Roll number is required" });
  }

  const query = "SELECT * FROM ranked_results WHERE roll_no = ?";
  db.query(query, [rollNumber], (err, results) => {
    if (err) {
      console.error("❌ SQL ERROR:", err.message); // more visible
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Result not found" });
    }

    return res.json(results[0]);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
