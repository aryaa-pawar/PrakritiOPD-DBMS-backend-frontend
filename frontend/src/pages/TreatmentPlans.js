// FILE: frontend/src/pages/TreatmentPlans.js
// ACTION: REPLACE

import React, { useEffect, useState } from "react";
import axios from "axios";

function TreatmentPlans() {

    const [plans, setPlans] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [form, setForm] = useState({
        Patient_ID: "",
        Doctor_ID: "",
        Diagnosis: "",
        Start_Date: "",
        End_Date: ""
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [plansRes, patientRes, doctorRes] = await Promise.all([
                axios.get("http://localhost:5000/treatment-plans"),
                axios.get("http://localhost:5000/patients"),
                axios.get("http://localhost:5000/staff/doctors")
            ]);

            setPlans(plansRes.data || []);
            setPatients(patientRes.data || []);
            setDoctors(doctorRes.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:5000/treatment-plans", form);

            alert("Treatment Plan Created ✅");

            setForm({
                Patient_ID: "",
                Doctor_ID: "",
                Diagnosis: "",
                Start_Date: "",
                End_Date: ""
            });

            fetchData();
        } catch (err) {
            console.log(err);
            alert("Error creating plan ❌");
        }
    };

    return (
        <div className="p-6 bg-[#f5f9f6] min-h-screen">

            <h1 className="text-2xl font-bold mb-6 text-green-800">
                Treatment Plans
            </h1>

            {/* 🔹 CREATE FORM */}
            <div className="bg-white p-5 rounded-lg shadow mb-8">
                <h2 className="text-lg font-semibold mb-4">Create Treatment Plan</h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

                    <select
                        value={form.Patient_ID}
                        onChange={(e) => setForm({ ...form, Patient_ID: e.target.value })}
                        required
                        className="p-2 border rounded"
                    >
                        <option value="">Select Patient</option>
                        {patients.map(p => (
                            <option key={p.Patient_ID} value={p.Patient_ID}>
                                {p.First_Name} {p.Last_Name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={form.Doctor_ID}
                        onChange={(e) => setForm({ ...form, Doctor_ID: e.target.value })}
                        required
                        className="p-2 border rounded"
                    >
                        <option value="">Select Doctor</option>
                        {doctors.map(d => (
                            <option key={d.Staff_ID} value={d.Staff_ID}>
                                {d.First_Name} {d.Last_Name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="text"
                        placeholder="Diagnosis"
                        value={form.Diagnosis}
                        onChange={(e) => setForm({ ...form, Diagnosis: e.target.value })}
                        className="p-2 border rounded col-span-2"
                    />

                    <input
                        type="date"
                        value={form.Start_Date}
                        onChange={(e) => setForm({ ...form, Start_Date: e.target.value })}
                        required
                        className="p-2 border rounded"
                    />

                    <input
                        type="date"
                        value={form.End_Date}
                        onChange={(e) => setForm({ ...form, End_Date: e.target.value })}
                        className="p-2 border rounded"
                    />

                    <button
                        type="submit"
                        className="col-span-2 bg-green-700 text-white py-2 rounded hover:bg-green-800"
                    >
                        Create Plan
                    </button>
                </form>
            </div>


            {/* 🔹 TABLE */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg shadow">
                    <thead className="bg-green-100">
                        <tr>
                            <th className="p-3 text-left">Plan ID</th>
                            <th className="p-3 text-left">Patient</th>
                            <th className="p-3 text-left">Doctor</th>
                            <th className="p-3 text-left">Start</th>
                            <th className="p-3 text-left">End</th>
                            <th className="p-3 text-left">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {plans.map(plan => (
                            <tr key={plan.Plan_ID} className="border-t">
                                <td className="p-3">{plan.Plan_ID}</td>
                                <td className="p-3">{plan.Patient_Name}</td>
                                <td className="p-3">{plan.Doctor_Name}</td>
                                <td className="p-3">{new Date(plan.Start_Date).toLocaleDateString()}</td>
                                <td className="p-3">
                                    {plan.End_Date ? new Date(plan.End_Date).toLocaleDateString() : "-"}
                                </td>
                                <td className="p-3">
                                    <span className="bg-green-200 text-green-800 px-2 py-1 rounded">
                                        {plan.Plan_Status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default TreatmentPlans;