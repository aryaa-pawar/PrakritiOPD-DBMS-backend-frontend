// FILE: src/pages/Payments.js
// ACTION: ADD

import React, { useEffect, useState } from "react";
import axios from "axios";

function Payments() {

    const [bills, setBills] = useState([]);
    const [payments, setPayments] = useState([]);

    const [form, setForm] = useState({
        Bill_ID: "",
        Amount: "",
        Payment_Mode: "Cash",
        Transaction_Reference: ""
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [b, p] = await Promise.all([
            axios.get("http://localhost:5000/billing"),
            axios.get("http://localhost:5000/payments")
        ]);

        setBills(b.data);
        setPayments(p.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addPayment = async () => {
        try {
            await axios.post("http://localhost:5000/payments", form);
            fetchData();
            alert("Payment Added ✅");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-2xl font-bold mb-4">Payments</h1>

            <div className="bg-white p-5 rounded-xl shadow mb-6 grid grid-cols-2 gap-4">

                <select name="Bill_ID" onChange={handleChange} className="border p-2 rounded">
                    <option>Select Bill</option>
                    {bills.map(b => (
                        <option key={b.Bill_ID} value={b.Bill_ID}>
                            Bill {b.Bill_ID}
                        </option>
                    ))}
                </select>

                <input name="Amount" placeholder="Amount" onChange={handleChange} className="border p-2 rounded" />

                <select name="Payment_Mode" onChange={handleChange} className="border p-2 rounded">
                    <option>Cash</option>
                    <option>UPI</option>
                    <option>Card</option>
                </select>

                <input name="Transaction_Reference" placeholder="Reference" onChange={handleChange} className="border p-2 rounded" />

                <button onClick={addPayment} className="bg-primary text-white p-2 rounded col-span-2">
                    Add Payment
                </button>

            </div>

            <table className="w-full bg-white shadow rounded-xl">

                <thead className="bg-gray-100">
                    <tr>
                        <th>Bill</th>
                        <th>Amount</th>
                        <th>Mode</th>
                    </tr>
                </thead>

                <tbody>
                    {payments.map(p => (
                        <tr key={p.Payment_ID} className="text-center border-t">
                            <td>{p.Bill_ID}</td>
                            <td>₹ {p.Amount}</td>
                            <td>{p.Payment_Mode}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Payments;