// FILE: src/pages/Billing.js
// ACTION: ADD

import React, { useEffect, useState } from "react";
import axios from "axios";

function Billing() {

    const [plans, setPlans] = useState([]);
    const [bills, setBills] = useState([]);

    const [form, setForm] = useState({
        Plan_ID: "",
        Total_Amount: "",
        Tax: "",
        Discount: ""
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [p, b] = await Promise.all([
            axios.get("http://localhost:5000/treatment-plans"),
            axios.get("http://localhost:5000/billing")
        ]);

        setPlans(p.data);
        setBills(b.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const generateBill = async () => {
        try {
            await axios.post("http://localhost:5000/billing/generate", form);
            fetchData();
            alert("Bill Generated ✅");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-2xl font-bold mb-4">Billing</h1>

            <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-2 gap-4">

                <select name="Plan_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Plan</option>
                    {plans.map(p => (
                        <option key={p.Plan_ID} value={p.Plan_ID}>
                            Plan {p.Plan_ID}
                        </option>
                    ))}
                </select>

                <input name="Total_Amount" placeholder="Total" onChange={handleChange} className="border p-2 rounded" />
                <input name="Tax" placeholder="Tax" onChange={handleChange} className="border p-2 rounded" />
                <input name="Discount" placeholder="Discount" onChange={handleChange} className="border p-2 rounded" />

                <button onClick={generateBill} className="bg-primary text-white p-2 rounded col-span-2">
                    Generate Bill
                </button>

            </div>

            <table className="w-full bg-white shadow rounded-xl">

                <thead className="bg-gray-100">
                    <tr>
                        <th>Bill ID</th>
                        <th>Plan</th>
                        <th>Net Amount</th>
                    </tr>
                </thead>

                <tbody>
                    {bills.map(b => (
                        <tr key={b.Bill_ID} className="text-center border-t">
                            <td>{b.Bill_ID}</td>
                            <td>{b.Plan_ID}</td>
                            <td>₹ {b.Net_Amount}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Billing;