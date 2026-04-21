const db = require("../config/db");

// Use inventory in a session
exports.useInventory = (req, res) => {

    const { session_id, item_id, quantity } = req.body;

    if (!session_id || !item_id || !quantity) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = `
        INSERT INTO SESSION_INVENTORY_USAGE
        (Session_ID, Item_ID, Quantity_Used)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [session_id, item_id, quantity], (err, result) => {

        if (err) {
            console.log(err);

            // 🔥 Catch trigger error
            if (err.sqlMessage) {
                return res.status(400).json({ error: err.sqlMessage });
            }

            return res.status(500).json(err);
        }

        res.json({ message: "Inventory used successfully ✅" });
    });
};