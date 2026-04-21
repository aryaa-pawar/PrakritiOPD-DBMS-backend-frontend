// FILE: src/pages/Patients.js
// ACTION: ADD

import React, { useEffect, useState } from "react";
import axios from "axios";

function Patients() {

    const [patients, setPatients] = useState([]);
    const [form, setForm] = useState({
        First_Name: "",
        Last_Name: "",
        DOB: "",
        Gender: "Male",
        Contact_Number: "",
        Email: "",
        Address: "",
        Prakriti_Type: ""
    });

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const res = await axios.get("http://localhost:5000/patients");
            setPatients(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addPatient = async () => {
        try {
            await axios.post("http://localhost:5000/patients", form);
            fetchPatients();
            alert("Patient Added ✅");

            setForm({
                First_Name: "",
                Last_Name: "",
                DOB: "",
                Gender: "Male",
                Contact_Number: "",
                Email: "",
                Address: "",
                Prakriti_Type: ""
            });

        } catch (err) {
            console.log(err);
            alert("Error adding patient ❌");
        }
    };

    const deletePatient = async (id) => {
        if (!window.confirm("Delete this patient?")) return;

        try {
            await axios.delete(`http://localhost:5000/patients/${id}`);
            fetchPatients();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-2xl font-bold mb-4">Patients</h1>

            {/* FORM */}
            <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-2 gap-4">

                <input name="First_Name" value={form.First_Name} onChange={handleChange} placeholder="First Name" className="border p-2 rounded" />
                <input name="Last_Name" value={form.Last_Name} onChange={handleChange} placeholder="Last Name" className="border p-2 rounded" />

                <input type="date" name="DOB" value={form.DOB} onChange={handleChange} className="border p-2 rounded" />

                <select name="Gender" value={form.Gender} onChange={handleChange} className="border p-2 rounded">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <input name="Contact_Number" value={form.Contact_Number} onChange={handleChange} placeholder="Contact" className="border p-2 rounded" />

                <input name="Email" value={form.Email} onChange={handleChange} placeholder="Email" className="border p-2 rounded" />

                <input name="Prakriti_Type" value={form.Prakriti_Type} onChange={handleChange} placeholder="Prakriti (Vata/Pitta/Kapha)" className="border p-2 rounded col-span-2" />

                <textarea name="Address" value={form.Address} onChange={handleChange} placeholder="Address" className="border p-2 rounded col-span-2" />

                <button onClick={addPatient} className="bg-primary text-white p-2 rounded col-span-2">
                    Add Patient
                </button>

            </div>

            {/* TABLE */}
            <table className="w-full bg-white shadow rounded-xl overflow-hidden">

                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Contact</th>
                        <th className="p-3">Prakriti</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {patients.map((p) => (
                        <tr key={p.Patient_ID} className="text-center border-t">

                            <td className="p-2">{p.First_Name} {p.Last_Name}</td>
                            <td className="p-2">{p.Contact_Number}</td>
                            <td className="p-2">{p.Prakriti_Type}</td>

                            <td className="p-2">
                                <button
                                    onClick={() => deletePatient(p.Patient_ID)}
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

export default Patients;