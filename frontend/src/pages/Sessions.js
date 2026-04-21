// FILE: src/pages/Sessions.js
// ACTION: ADD

import React, { useEffect, useState } from "react";
import axios from "axios";

function Sessions() {

    const [sessions, setSessions] = useState([]);
    const [plans, setPlans] = useState([]);
    const [therapies, setTherapies] = useState([]);
    const [therapists, setTherapists] = useState([]);

    const [form, setForm] = useState({
        Plan_ID: "",
        Therapy_ID: "",
        Therapist_ID: "",
        Session_Date: "",
        Start_Time: "",
        End_Time: "",
        Session_Notes: ""
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [s, p, t, th] = await Promise.all([
                axios.get("http://localhost:5000/sessions"),
                axios.get("http://localhost:5000/treatment-plans"),
                axios.get("http://localhost:5000/therapy"),
                axios.get("http://localhost:5000/staff/therapists")
            ]);

            setSessions(s.data);
            setPlans(p.data);
            setTherapies(t.data);
            setTherapists(th.data);

        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const createSession = async () => {
        try {
            await axios.post("http://localhost:5000/sessions", form);
            fetchData();
            alert("Session Scheduled ✅");
        } catch (err) {
            console.log(err);
            alert("Error ❌");
        }
    };

    const deleteSession = async (id) => {
        if (!window.confirm("Delete session?")) return;

        try {
            await axios.delete(`http://localhost:5000/sessions/${id}`);
            fetchData();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-2xl font-bold mb-4">Therapy Sessions</h1>

            {/* FORM */}
            <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-2 gap-4">

                <select name="Plan_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Plan</option>
                    {plans.map(p => (
                        <option key={p.Plan_ID} value={p.Plan_ID}>
                            Plan {p.Plan_ID}
                        </option>
                    ))}
                </select>

                <select name="Therapy_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Therapy</option>
                    {therapies.map(t => (
                        <option key={t.Therapy_ID} value={t.Therapy_ID}>
                            {t.Therapy_Name}
                        </option>
                    ))}
                </select>

                <select name="Therapist_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Therapist</option>
                    {therapists.map(t => (
                        <option key={t.Staff_ID} value={t.Staff_ID}>
                            {t.First_Name} {t.Last_Name}
                        </option>
                    ))}
                </select>

                <input type="date" name="Session_Date" onChange={handleChange} className="border p-2 rounded" />
                <input type="time" name="Start_Time" onChange={handleChange} className="border p-2 rounded" />
                <input type="time" name="End_Time" onChange={handleChange} className="border p-2 rounded" />

                <textarea name="Session_Notes" placeholder="Notes" onChange={handleChange} className="border p-2 rounded col-span-2" />

                <button onClick={createSession} className="bg-primary text-white p-2 rounded col-span-2">
                    Schedule Session
                </button>

            </div>

            {/* TABLE */}
            <table className="w-full bg-white shadow rounded-xl">

                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">Plan</th>
                        <th className="p-2">Therapy</th>
                        <th className="p-2">Therapist</th>
                        <th className="p-2">Date</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {sessions.map(s => (
                        <tr key={s.Session_ID} className="text-center border-t">

                            <td>{s.Plan_ID}</td>
                            <td>{s.Therapy_ID}</td>
                            <td>{s.Therapist_ID}</td>
                            <td>{s.Session_Date}</td>

                            <td>
                                <button
                                    onClick={() => deleteSession(s.Session_ID)}
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Sessions;