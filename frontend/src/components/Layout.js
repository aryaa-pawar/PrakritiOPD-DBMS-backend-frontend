// FILE: frontend/src/components/Layout.js
// ACTION: REPLACE

import React from "react";
import { Link } from "react-router-dom";

function Layout({ children }) {
    return (
        <div className="flex">

            {/* Sidebar */}
            <div className="w-64 bg-green-800 text-white min-h-screen p-5">
                <h2 className="text-xl font-bold mb-6">Prakriti OPD</h2>

                <ul className="space-y-4">
                    <li><Link to="/">Dashboard</Link></li>
                    <li><Link to="/patients">Patients</Link></li>
                    <li><Link to="/appointments">Appointments</Link></li>
                    <li><Link to="/treatments">Treatments</Link></li>
                    <li><Link to="/billing">Billing</Link></li>
                </ul>
            </div>

            {/* Content */}
            <div className="flex-1 p-5 bg-[#f5f9f6] min-h-screen">
                {children}
            </div>

        </div>
    );
}

export default Layout;