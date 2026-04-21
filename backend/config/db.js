const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "arya123",
    database: "PrakritiOPD"
});

db.connect((err) => {
    if (err) {
        console.log("DB Connection Failed ❌", err);
    } else {
        console.log("MySQL Connected ✅");
    }
});

module.exports = db;