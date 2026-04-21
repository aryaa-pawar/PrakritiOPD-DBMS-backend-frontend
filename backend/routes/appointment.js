// FILE: backend/routes/appointment.js
// ACTION: REPLACE

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all appointments
router.get("/", (req, res) => {
    const sql = `
        SELECT 
        a.Appointment_ID,
        CONCAT(p.First_Name,' ',p.Last_Name) AS Patient_Name,
        CONCAT(s.First_Name,' ',s.Last_Name) AS Doctor_Name,
        a.Appointment_Date,
        a.Appointment_Time,
        a.Appointment_Type,
        a.Status
        FROM appointment a
        JOIN patient p ON a.Patient_ID = p.Patient_ID
        JOIN staff s ON a.Doctor_ID = s.Staff_ID
        ORDER BY a.Appointment_Date DESC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }
        res.json(result);
    });
});

// ADD appointment
router.post("/", (req, res) => {
    const { Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time, Appointment_Type } = req.body;

    if (!Patient_ID || !Doctor_ID) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const sql = `
        INSERT INTO appointment 
        (Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time, Appointment_Type)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time, Appointment_Type],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }
            res.json({ message: "Appointment created" });
        }
    );
});

module.exports = router;