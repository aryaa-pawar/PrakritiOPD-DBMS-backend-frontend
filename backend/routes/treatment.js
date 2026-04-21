// FILE: backend/routes/treatment.js
// ACTION: CREATE

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ GET all treatments
router.get("/", (req, res) => {
    const sql = `
        SELECT 
            t.Treatment_ID,
            t.Treatment_Name,
            t.Cost,
            t.Duration,
            t.Description
        FROM treatment t
        ORDER BY t.Treatment_ID DESC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ✅ CREATE treatment
router.post("/", (req, res) => {
    const { Treatment_Name, Cost, Duration, Description } = req.body;

    const sql = `
        INSERT INTO treatment 
        (Treatment_Name, Cost, Duration, Description)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [Treatment_Name, Cost, Duration, Description],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Treatment created" });
        }
    );
});

module.exports = router;