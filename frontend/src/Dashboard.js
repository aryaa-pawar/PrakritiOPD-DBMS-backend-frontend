import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [stats, setStats] = useState({
        totalPatients: 0,
        revenue: 0,
        sessions: 0,
        lowStock: []
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get("http://localhost:5000/dashboard/stats");
            setStats(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>

            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white shadow p-5 rounded-xl">
                    <h3 className="text-gray-500">Total Patients</h3>
                    <p className="text-2xl font-bold">{stats.totalPatients}</p>
                </div>

                <div className="bg-white shadow p-5 rounded-xl">
                    <h3 className="text-gray-500">Revenue</h3>
                    <p className="text-2xl font-bold">₹ {stats.revenue}</p>
                </div>

                <div className="bg-white shadow p-5 rounded-xl">
                    <h3 className="text-gray-500">Sessions</h3>
                    <p className="text-2xl font-bold">{stats.sessions}</p>
                </div>

            </div>

            {/* Low Stock */}
            <div className="mt-10">
                <h2 className="text-xl font-semibold mb-3">Low Stock ⚠️</h2>

                <table className="w-full bg-white shadow rounded-xl overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Item ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.lowStock?.map((item) => (
                            <tr key={item.Item_ID} className="text-center border-t">
                                <td className="p-2">{item.Item_ID}</td>
                                <td className="p-2">{item.Item_Name}</td>
                                <td className="p-2 text-red-500 font-bold">
                                    {item.Quantity_In_Stock}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Dashboard;