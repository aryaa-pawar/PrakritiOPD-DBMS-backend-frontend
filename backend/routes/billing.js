// FILE: backend/routes/billing.js
// ACTION: REPLACE (use this full working version)

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all bills
router.get("/", (req, res) => {
    db.query("SELECT * FROM BILL", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GENERATE BILL
router.post("/generate", (req, res) => {
    const { Plan_ID, Total_Amount, Tax, Discount } = req.body;

    const sql = `
        INSERT INTO BILL (Plan_ID, Bill_Date, Total_Amount, Tax, Discount)
        VALUES (?, CURDATE(), ?, ?, ?)
    `;

    db.query(sql, [Plan_ID, Total_Amount, Tax, Discount], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Bill Generated", billId: result.insertId });
    });
});

module.exports = router;