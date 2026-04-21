const db = require("../config/db");

// GET all patients
exports.getPatients = (req, res) => {
    db.query("SELECT * FROM PATIENT", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// ADD patient
exports.addPatient = (req, res) => {

    const {
        First_Name,
        Last_Name,
        DOB,
        Gender,
        Contact_Number,
        Email,
        Address,
        Prakriti_Type
    } = req.body;

    const sql = `
        INSERT INTO PATIENT 
        (First_Name, Last_Name, DOB, Gender, Contact_Number, Email, Address, Prakriti_Type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [First_Name, Last_Name, DOB, Gender, Contact_Number, Email, Address, Prakriti_Type],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Patient added successfully" });
        }
    );
};

// DELETE
exports.deletePatient = (req, res) => {
    db.query(
        "DELETE FROM PATIENT WHERE Patient_ID=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Deleted" });
        }
    );
};