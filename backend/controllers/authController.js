const db = require("../config/db");

// LOGIN
exports.login = (req, res) => {

    const { Email, Password } = req.body;

    const sql = "SELECT * FROM STAFF WHERE Email=? AND Password=?";

    db.query(sql, [Email, Password], (err, result) => {

        if (err) return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(401).json({ message: "Invalid Credentials ❌" });
        }

        const user = result[0];

        res.json({
            message: "Login Successful ✅",
            user: {
                Staff_ID: user.Staff_ID,
                Name: user.First_Name + " " + user.Last_Name,
                Role: user.Role_Type
            }
        });
    });
};