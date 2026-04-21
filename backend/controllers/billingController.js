const db = require("../config/db");

// GET all bills
exports.getBills = (req, res) => {
    db.query("SELECT * FROM BILL", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// CREATE BILL
exports.createBill = (req, res) => {

    let { Plan_ID, Total_Amount, Tax, Discount } = req.body;

    // FIX: convert to numbers
    Plan_ID = parseInt(Plan_ID);
    Total_Amount = parseFloat(Total_Amount);
    Tax = parseFloat(Tax) || 0;
    Discount = parseFloat(Discount) || 0;

    if (!Plan_ID || !Total_Amount) {
        return res.status(400).json({ error: "Plan_ID and Total_Amount required" });
    }

    const sql = `
        INSERT INTO BILL 
        (Plan_ID, Bill_Date, Total_Amount, Tax, Discount)
        VALUES (?, CURDATE(), ?, ?, ?)
    `;

    db.query(sql, [Plan_ID, Total_Amount, Tax, Discount], (err) => {
        if (err) {
            console.log("SQL ERROR:", err);
            return res.status(500).json(err);
        }
        res.json({ message: "Bill Generated" });
    });
};

// ADD PAYMENT
exports.addPayment = (req, res) => {

    let { Bill_ID, Amount, Payment_Mode } = req.body;

    Bill_ID = parseInt(Bill_ID);
    Amount = parseFloat(Amount);

    if (!Bill_ID || !Amount) {
        return res.status(400).json({ error: "Bill_ID and Amount required" });
    }

    const sql = `
        INSERT INTO PAYMENT
        (Bill_ID, Amount, Payment_Date, Payment_Mode)
        VALUES (?, ?, CURDATE(), ?)
    `;

    db.query(sql, [Bill_ID, Amount, Payment_Mode], (err) => {
        if (err) {
            console.log("SQL ERROR:", err);
            return res.status(500).json(err);
        }
        res.json({ message: "Payment Recorded" });
    });
};