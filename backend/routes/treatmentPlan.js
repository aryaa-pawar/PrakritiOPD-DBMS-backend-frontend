// FILE: backend/routes/treatmentPlan.js
// ACTION: REPLACE

const express = require("express");
const router = express.Router();
const db = require("../config/db");


// ✅ GET ALL TREATMENT PLANS
router.get("/", (req, res) => {
    const sql = `
        SELECT 
            tp.Plan_ID,
            p.First_Name AS Patient_Name,
            s.First_Name AS Doctor_Name,
            tp.Start_Date,
            tp.End_Date,
            tp.Plan_Status
        FROM TREATMENT_PLAN tp
        JOIN PATIENT p ON tp.Patient_ID = p.Patient_ID
        JOIN STAFF s ON tp.Doctor_ID = s.Staff_ID
        ORDER BY tp.Plan_ID DESC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }
        res.json(result);
    });
});


// ✅ ADD NEW PLAN
router.post("/", (req, res) => {
    const { Patient_ID, Doctor_ID, Diagnosis, Start_Date, End_Date } = req.body;

    if (!Patient_ID || !Doctor_ID || !Start_Date) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = `
        INSERT INTO TREATMENT_PLAN 
        (Patient_ID, Doctor_ID, Diagnosis, Start_Date, End_Date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [Patient_ID, Doctor_ID, Diagnosis, Start_Date, End_Date],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }
            res.json({ message: "Plan created", id: result.insertId });
        }
    );
});


// ✅ DELETE PLAN
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM TREATMENT_PLAN WHERE Plan_ID = ?",
        [id],
        (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }
            res.json({ message: "Deleted successfully" });
        }
    );
});

module.exports = router;