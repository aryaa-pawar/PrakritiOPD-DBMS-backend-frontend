const db = require("../config/db");

exports.getStats = (req, res) => {

    const stats = {};

    // Total Patients
    db.query("SELECT COUNT(*) AS totalPatients FROM PATIENT", (err, result) => {
        if (err) return res.status(500).json(err);

        stats.totalPatients = result[0].totalPatients;

        // Today's Appointments
        db.query(
            "SELECT COUNT(*) AS todayAppointments FROM APPOINTMENT WHERE Appointment_Date = CURDATE()",
            (err2, result2) => {

                stats.todayAppointments = result2[0].todayAppointments;

                // Revenue
                db.query(
                    "SELECT IFNULL(SUM(Net_Amount),0) AS revenue FROM BILL",
                    (err3, result3) => {

                        stats.revenue = result3[0].revenue;

                        // Active Treatments
                        db.query(
                            "SELECT COUNT(*) AS activePlans FROM TREATMENT_PLAN WHERE Plan_Status='Active'",
                            (err4, result4) => {

                                stats.activePlans = result4[0].activePlans;

                                res.json(stats);
                            }
                        );
                    }
                );
            }
        );
    });
};