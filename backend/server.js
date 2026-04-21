// FILE: backend/server.js
// ACTION: REPLACE

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/patients", require("./routes/patient"));
app.use("/appointment", require("./routes/appointment")); // ✅ IMPORTANT
app.use("/billing", require("./routes/billing"));
app.use("/inventory", require("./routes/inventory"));
app.use("/dashboard", require("./routes/dashboard"));
app.use("/treatment-plans", require("./routes/treatment"));
app.use("/staff", require("./routes/staff"));
app.use("/auth", require("./routes/auth"));

// Test route
app.get("/", (req, res) => {
    res.send("Backend Running 🚀");
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});