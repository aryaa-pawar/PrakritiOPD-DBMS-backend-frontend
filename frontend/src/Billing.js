import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, TextField, Button, Grid, Card, CardContent } from "@mui/material";

function Billing() {

    const [bills, setBills] = useState([]);

    const [billForm, setBillForm] = useState({
        Plan_ID: "",
        Total_Amount: "",
        Tax: "",
        Discount: ""
    });

    const [paymentForm, setPaymentForm] = useState({
        Bill_ID: "",
        Amount: "",
        Payment_Mode: "Cash"
    });

    useEffect(() => {
        fetchBills();
    }, []);

    const fetchBills = async () => {
        const res = await axios.get("http://localhost:5000/billing");
        setBills(res.data);
    };

    const handleBillChange = (e) => {
        setBillForm({ ...billForm, [e.target.name]: e.target.value });
    };

    const handlePaymentChange = (e) => {
        setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
    };

    const createBill = async () => {
        await axios.post("http://localhost:5000/billing", billForm);
        fetchBills();
    };

    const addPayment = async () => {
        await axios.post("http://localhost:5000/billing/payment", paymentForm);
        alert("Payment Done ✅");
    };

    return (
        <Box>

            <Typography variant="h4">Billing System 💰</Typography>

            {/* CREATE BILL */}
            <Typography variant="h6">Generate Bill</Typography>

            <Grid container spacing={2}>
                {Object.keys(billForm).map((key) => (
                    <Grid item xs={3} key={key}>
                        <TextField
                            label={key}
                            name={key}
                            onChange={handleBillChange}
                            fullWidth
                        />
                    </Grid>
                ))}
            </Grid>

            <Button variant="contained" onClick={createBill} sx={{ mt: 2 }}>
                Generate Bill
            </Button>

            {/* PAYMENT */}
            <Typography variant="h6" mt={4}>Add Payment</Typography>

            <Grid container spacing={2}>
                {Object.keys(paymentForm).map((key) => (
                    <Grid item xs={3} key={key}>
                        <TextField
                            label={key}
                            name={key}
                            onChange={handlePaymentChange}
                            fullWidth
                        />
                    </Grid>
                ))}
            </Grid>

            <Button variant="contained" onClick={addPayment} sx={{ mt: 2 }}>
                Pay
            </Button>

            {/* DISPLAY */}
            <Typography mt={4}>Bills</Typography>

            <Grid container spacing={2}>
                {bills.map(b => (
                    <Grid item xs={3} key={b.Bill_ID}>
                        <Card>
                            <CardContent>
                                Bill ID: {b.Bill_ID}
                                <br />
                                Plan: {b.Plan_ID}
                                <br />
                                Amount: ₹{b.Net_Amount}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Box>
    );
}

export default Billing;