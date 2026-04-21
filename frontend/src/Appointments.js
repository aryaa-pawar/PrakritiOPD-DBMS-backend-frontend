import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {

    const [appointments, setAppointments] = useState([]);
    const [form, setForm] = useState({
        Patient_ID: "",
        Doctor_ID: "",
        Appointment_Date: "",
        Appointment_Time: ""
    });

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        const res = await axios.get("http://localhost:5000/appointments");
        setAppointments(res.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addAppointment = async () => {
        await axios.post("http://localhost:5000/appointments", form);
        fetchAppointments();
    };

    return (
        <div>
            <h2>Appointments</h2>

            <input name="Patient_ID" placeholder="Patient ID" onChange={handleChange} />
            <input name="Doctor_ID" placeholder="Doctor ID" onChange={handleChange} />
            <input type="date" name="Appointment_Date" onChange={handleChange} />
            <input type="time" name="Appointment_Time" onChange={handleChange} />

            <button onClick={addAppointment}>Book</button>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map(a => (
                        <tr key={a.Appointment_ID}>
                            <td>{a.Appointment_ID}</td>
                            <td>{a.Patient_ID}</td>
                            <td>{a.Appointment_Date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Appointments;