// FILE: backend/routes/session.js
// ACTION: ADD

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all sessions
router.get("/", (req, res) => {
    db.query("SELECT * FROM THERAPY_SESSION", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// CREATE session
router.post("/", (req, res) => {
    const {
        Plan_ID,
        Therapy_ID,
        Therapist_ID,
        Session_Date,
        Start_Time,
        End_Time,
        Session_Notes
    } = req.body;

    const sql = `
        INSERT INTO THERAPY_SESSION
        (Plan_ID, Therapy_ID, Therapist_ID, Session_Date, Start_Time, End_Time, Session_Notes)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
        [Plan_ID, Therapy_ID, Therapist_ID, Session_Date, Start_Time, End_Time, Session_Notes],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Session created" });
        }
    );
});

// DELETE session
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM THERAPY_SESSION WHERE Session_ID=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Deleted" });
        }
    );
});

// ADD inventory usage (TRIGGER RUNS HERE 🔥)
router.post("/usage", (req, res) => {
    const { Session_ID, Item_ID, Quantity_Used } = req.body;

    db.query(
        "INSERT INTO SESSION_INVENTORY_USAGE (Session_ID, Item_ID, Quantity_Used) VALUES (?, ?, ?)",
        [Session_ID, Item_ID, Quantity_Used],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Inventory updated" });
        }
    );
});

module.exports = router;