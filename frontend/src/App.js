// FILE: frontend/src/App.js
// ACTION: REPLACE

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

// ✅ CORRECT PATHS (your files are in src, not pages)
import Dashboard from "./Dashboard";
import Patients from "./Patients";
import Appointments from "./Appointments";
import Treatments from "./Treatments";
import Billing from "./Billing";

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/patients" element={<Patients />} />
                    <Route path="/appointments" element={<Appointments />} />
                    <Route path="/treatments" element={<Treatments />} />
                    <Route path="/billing" element={<Billing />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;