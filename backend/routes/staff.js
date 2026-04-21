// FILE: backend/routes/staff.js
// ACTION: REPLACE

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ GET ALL STAFF
router.get("/", (req, res) => {
    db.query("SELECT * FROM STAFF", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ✅ GET DOCTORS (IMPORTANT FIX)
router.get("/doctors", (req, res) => {
    const sql = `
        SELECT s.Staff_ID, s.First_Name, s.Last_Name
        FROM STAFF s
        JOIN DOCTOR d ON s.Staff_ID = d.Staff_ID
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// ✅ GET THERAPISTS (for next module)
router.get("/therapists", (req, res) => {
    const sql = `
        SELECT s.Staff_ID, s.First_Name, s.Last_Name
        FROM STAFF s
        JOIN THERAPIST t ON s.Staff_ID = t.Staff_ID
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

module.exports = router;