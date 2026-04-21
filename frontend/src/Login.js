import React, { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Typography } from "@mui/material";

function Login({ setUser }) {

    const [form, setForm] = useState({
        Email: "",
        Password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const login = async () => {
        try {
            const res = await axios.post("http://localhost:5000/auth/login", form);
            setUser(res.data.user);
        } catch (err) {
            alert("Invalid Credentials ❌");
        }
    };

    return (
        <Box sx={{ padding: "100px", textAlign: "center" }}>
            <Typography variant="h4">Login</Typography>

            <TextField
                label="Email"
                name="Email"
                fullWidth
                onChange={handleChange}
                sx={{ mt: 2 }}
            />

            <TextField
                label="Password"
                name="Password"
                type="password"
                fullWidth
                onChange={handleChange}
                sx={{ mt: 2 }}
            />

            <Button variant="contained" onClick={login} sx={{ mt: 2 }}>
                Login
            </Button>
        </Box>
    );
}

export default Login;