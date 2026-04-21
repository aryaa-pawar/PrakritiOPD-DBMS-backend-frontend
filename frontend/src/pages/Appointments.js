// FILE: src/pages/Appointments.js
// ACTION: ADD

import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {

    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [form, setForm] = useState({
        Patient_ID: "",
        Doctor_ID: "",
        Appointment_Date: "",
        Appointment_Time: "",
        Appointment_Type: "Consultation"
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [a, p, d] = await Promise.all([
                axios.get("http://localhost:5000/appointments"),
                axios.get("http://localhost:5000/patients"),
                axios.get("http://localhost:5000/staff/doctors")
            ]);

            setAppointments(a.data);
            setPatients(p.data);
            setDoctors(d.data);

        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addAppointment = async () => {
        try {
            await axios.post("http://localhost:5000/appointments", form);
            fetchData();
            alert("Appointment Booked ✅");
        } catch (err) {
            console.log(err);
            alert("Error ❌");
        }
    };

    const deleteAppointment = async (id) => {
        if (!window.confirm("Delete appointment?")) return;

        try {
            await axios.delete(`http://localhost:5000/appointments/${id}`);
            fetchData();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-2xl font-bold mb-4">Appointments</h1>

            {/* FORM */}
            <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-2 gap-4">

                {/* Patient */}
                <select name="Patient_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Patient</option>
                    {patients.map(p => (
                        <option key={p.Patient_ID} value={p.Patient_ID}>
                            {p.First_Name} {p.Last_Name}
                        </option>
                    ))}
                </select>

                {/* Doctor */}
                <select name="Doctor_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Doctor</option>
                    {doctors.map(d => (
                        <option key={d.Staff_ID} value={d.Staff_ID}>
                            {d.First_Name} {d.Last_Name}
                        </option>
                    ))}
                </select>

                <input type="date" name="Appointment_Date" onChange={handleChange} className="border p-2 rounded" />
                <input type="time" name="Appointment_Time" onChange={handleChange} className="border p-2 rounded" />

                <select name="Appointment_Type" onChange={handleChange} className="border p-2 rounded col-span-2">
                    <option>Consultation</option>
                    <option>Follow-up</option>
                </select>

                <button onClick={addAppointment} className="bg-primary text-white p-2 rounded col-span-2">
                    Book Appointment
                </button>

            </div>

            {/* TABLE */}
            <table className="w-full bg-white shadow rounded-xl overflow-hidden">

                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-3">Patient</th>
                        <th className="p-3">Doctor</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Time</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {appointments.map(a => (
                        <tr key={a.Appointment_ID} className="text-center border-t">

                            <td>{a.Patient_ID}</td>
                            <td>{a.Doctor_ID}</td>
                            <td>{a.Appointment_Date}</td>
                            <td>{a.Appointment_Time}</td>
                            <td className="text-green-600">{a.Status}</td>

                            <td>
                                <button
                                    onClick={() => deleteAppointment(a.Appointment_ID)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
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

export default Appointments;