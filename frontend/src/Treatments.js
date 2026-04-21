import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, TextField, Button, Grid, Card, CardContent } from "@mui/material";

function Treatments() {

    const [plans, setPlans] = useState([]);
    const [sessions, setSessions] = useState([]);

    const [planForm, setPlanForm] = useState({
        Patient_ID: "",
        Doctor_ID: "",
        Diagnosis: "",
        Start_Date: ""
    });

    const [sessionForm, setSessionForm] = useState({
        Plan_ID: "",
        Therapy_ID: "",
        Therapist_ID: "",
        Session_Date: ""
    });

    useEffect(() => {
        fetchPlans();
        fetchSessions();
    }, []);

    const fetchPlans = async () => {
        const res = await axios.get("http://localhost:5000/treatment/plans");
        setPlans(res.data);
    };

    const fetchSessions = async () => {
        const res = await axios.get("http://localhost:5000/treatment/sessions");
        setSessions(res.data);
    };

    const handlePlanChange = (e) => {
        setPlanForm({ ...planForm, [e.target.name]: e.target.value });
    };

    const handleSessionChange = (e) => {
        setSessionForm({ ...sessionForm, [e.target.name]: e.target.value });
    };

    const addPlan = async () => {
        await axios.post("http://localhost:5000/treatment/plans", planForm);
        fetchPlans();
    };

    const addSession = async () => {
        await axios.post("http://localhost:5000/treatment/sessions", sessionForm);
        fetchSessions();
    };

    return (
        <Box>

            <Typography variant="h4">Treatment System 🌿</Typography>

            {/* PLAN */}
            <Typography variant="h6">Create Treatment Plan</Typography>

            <Grid container spacing={2}>
                {Object.keys(planForm).map((key) => (
                    <Grid item xs={3} key={key}>
                        <TextField
                            label={key}
                            name={key}
                            onChange={handlePlanChange}
                            fullWidth
                        />
                    </Grid>
                ))}
            </Grid>

            <Button onClick={addPlan} variant="contained" sx={{ mt: 2 }}>
                Create Plan
            </Button>

            {/* SESSION */}
            <Typography variant="h6" mt={4}>Add Session</Typography>

            <Grid container spacing={2}>
                {Object.keys(sessionForm).map((key) => (
                    <Grid item xs={3} key={key}>
                        <TextField
                            label={key}
                            name={key}
                            onChange={handleSessionChange}
                            fullWidth
                        />
                    </Grid>
                ))}
            </Grid>

            <Button onClick={addSession} variant="contained" sx={{ mt: 2 }}>
                Add Session
            </Button>

            {/* DISPLAY */}
            <Typography mt={4}>Plans</Typography>

            <Grid container spacing={2}>
                {plans.map(p => (
                    <Grid item xs={3} key={p.Plan_ID}>
                        <Card>
                            <CardContent>
                                Plan ID: {p.Plan_ID}
                                <br />
                                Patient: {p.Patient_ID}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Typography mt={4}>Sessions</Typography>

            <Grid container spacing={2}>
                {sessions.map(s => (
                    <Grid item xs={3} key={s.Session_ID}>
                        <Card>
                            <CardContent>
                                Plan: {s.Plan_ID}
                                <br />
                                Therapy: {s.Therapy_ID}
                                <br />
                                Date: {s.Session_Date}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Box>
    );
}

export default Treatments;