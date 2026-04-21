const db = require("../config/db");

// GET all treatment plans
exports.getPlans = (req, res) => {
    db.query("SELECT * FROM TREATMENT_PLAN", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// ADD treatment plan
exports.addPlan = (req, res) => {

    const {
        Patient_ID,
        Doctor_ID,
        Diagnosis,
        Start_Date
    } = req.body;

    const sql = `
        INSERT INTO TREATMENT_PLAN
        (Patient_ID, Doctor_ID, Diagnosis, Start_Date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [Patient_ID, Doctor_ID, Diagnosis, Start_Date], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Treatment Plan Created" });
    });
};

// GET sessions
exports.getSessions = (req, res) => {
    db.query("SELECT * FROM THERAPY_SESSION", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// ADD session
exports.addSession = (req, res) => {

    const {
        Plan_ID,
        Therapy_ID,
        Therapist_ID,
        Session_Date
    } = req.body;

    const sql = `
        INSERT INTO THERAPY_SESSION
        (Plan_ID, Therapy_ID, Therapist_ID, Session_Date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [Plan_ID, Therapy_ID, Therapist_ID, Session_Date], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Session Added" });
    });
};