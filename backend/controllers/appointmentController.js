const db = require("../config/db");

// GET all appointments
exports.getAppointments = (req, res) => {
    db.query("SELECT * FROM APPOINTMENT", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// ADD appointment
exports.addAppointment = (req, res) => {

    const { Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time } = req.body;

    if (!Patient_ID || !Doctor_ID || !Appointment_Date || !Appointment_Time) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = `
        INSERT INTO APPOINTMENT
        (Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [Patient_ID, Doctor_ID, Appointment_Date, Appointment_Time], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Appointment added" });
    });
};