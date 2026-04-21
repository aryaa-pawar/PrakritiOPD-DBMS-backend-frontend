import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, TextField, Card, CardContent, Typography, Grid, Button } from "@mui/material";

function Patients() {

    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState("");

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
        const res = await axios.get("http://localhost:5000/patients");
        setPatients(res.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addPatient = async () => {
        await axios.post("http://localhost:5000/patients", form);
        fetchPatients();
    };

    const deletePatient = async (id) => {
        await axios.delete(`http://localhost:5000/patients/${id}`);
        fetchPatients();
    };

    const filtered = patients.filter(p =>
        (p.First_Name + " " + p.Last_Name)
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <Box>

            <Typography variant="h4">Patients 🌿</Typography>

            {/* SEARCH */}
            <TextField
                label="Search Patient"
                fullWidth
                margin="normal"
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* FORM */}
            <Typography variant="h6">Add Patient</Typography>

            <Grid container spacing={2}>
                {Object.keys(form).map((key) => (
                    <Grid item xs={3} key={key}>
                        <TextField
                            label={key}
                            name={key}
                            fullWidth
                            onChange={handleChange}
                        />
                    </Grid>
                ))}
            </Grid>

            <Button variant="contained" onClick={addPatient} sx={{ mt: 2 }}>
                Add Patient
            </Button>

            {/* LIST */}
            <Grid container spacing={2} mt={2}>
                {filtered.map((p) => (
                    <Grid item xs={3} key={p.Patient_ID}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">
                                    {p.First_Name} {p.Last_Name}
                                </Typography>

                                <Typography>📞 {p.Contact_Number}</Typography>
                                <Typography>🌿 {p.Prakriti_Type}</Typography>

                                <Button
                                    color="error"
                                    onClick={() => deletePatient(p.Patient_ID)}
                                >
                                    Delete
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Box>
    );
}

export default Patients;