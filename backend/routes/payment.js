// FILE: backend/routes/payment.js
// ACTION: ADD

const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all payments
router.get("/", (req, res) => {
    db.query("SELECT * FROM PAYMENT", (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }
        res.json(result);
    });
});

// ADD payment
router.post("/", (req, res) => {
    const { Bill_ID, Amount, Payment_Mode, Transaction_Reference } = req.body;

    if (!Bill_ID || !Amount || !Payment_Mode) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = `
        INSERT INTO PAYMENT 
        (Bill_ID, Amount, Payment_Date, Payment_Mode, Transaction_Reference)
        VALUES (?, ?, CURDATE(), ?, ?)
    `;

    db.query(
        sql,
        [Bill_ID, Amount, Payment_Mode, Transaction_Reference],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }
            res.json({ message: "Payment added", id: result.insertId });
        }
    );
});

module.exports = router;