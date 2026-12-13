
const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// =============================================
// MIDDLEWARE
// =============================================

app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// =============================================
// DATABASE QUERY HELPER
// =============================================

function query(sql, values = []) {
    return new Promise((resolve, reject) => {
        db.query(sql, values, (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
}

// =============================================
// ERROR HANDLER
// =============================================

function handleError(res, error) {
    console.error("DATABASE / SERVER ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            success: false,
            message: "Duplicate entry. Check email or roll number."
        });
    }

    if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            success: false,
            message: "Selected student does not exist."
        });
    }

    if (error.code === "ER_BAD_FIELD_ERROR") {
        return res.status(400).json({
            success: false,
            message: "Database column mismatch. Check your MySQL table structure.",
            error: error.message
        });
    }

    if (error.code === "ER_DATA_TOO_LONG") {
        return res.status(400).json({
            success: false,
            message: "One of the entered values is too long.",
            error: error.message
        });
    }

    if (error.code === "ER_NO_DEFAULT_FOR_FIELD") {
        return res.status(400).json({
            success: false,
            message: "A required database field is missing.",
            error: error.message
        });
    }

    if (error.code === "ER_TRUNCATED_WRONG_VALUE") {
        return res.status(400).json({
            success: false,
            message: "Invalid date, time, or numeric value.",
            error: error.message
        });
    }

    res.status(500).json({
        success: false,
        message: error.message || "Internal server error."
    });
}

// =============================================
// COMMON HELPERS
// =============================================

function cleanData(body, allowedFields) {
    const data = {};

    allowedFields.forEach(field => {
        if (body[field] !== undefined) {
            data[field] =
                body[field] === "" ? null : body[field];
        }
    });

    return data;
}

function validateNumber(value, min, max) {
    if (value === null || value === undefined || value === "") {
        return true;
    }

    const number = Number(value);

    return Number.isFinite(number) &&
        number >= min &&
        number <= max;
}

function validateRequired(data, fields) {
    return fields.every(field => {
        return data[field] !== undefined &&
            data[field] !== null &&
            String(data[field]).trim() !== "";
    });
}

// =============================================
// HOME
// =============================================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =============================================
// DATABASE HEALTH CHECK
// =============================================

app.get("/api/health", async (req, res) => {
    try {
        await query("SELECT 1");

        res.json({
            success: true,
            status: "connected",
            message: "CampusFlow and MySQL connected successfully."
        });

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// STUDENT FIELDS
// =============================================

const studentFields = [
    "name",
    "roll_number",
    "email",
    "age",
    "course",
    "phone",
    "blood_group",
    "address",
    "marks",
    "attendance",
    "department",
    "year_of_study",
    "semester",
    "date_of_birth",
    "gender"
];

// =============================================
// GET ALL STUDENTS
// =============================================

app.get("/students", async (req, res) => {
    try {
        const students = await query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.json(students);

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// GET SINGLE STUDENT
// =============================================

app.get("/students/:id", async (req, res) => {
    try {
        const result = await query(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.json(result[0]);

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// ADD STUDENT
// =============================================

app.post("/students", async (req, res) => {
    try {
        const data = cleanData(req.body, studentFields);

        if (!validateRequired(data, ["name", "email"])) {
            return res.status(400).json({
                success: false,
                message: "Student name and email are required."
            });
        }

        if (!validateNumber(data.marks, 0, 100)) {
            return res.status(400).json({
                success: false,
                message: "Marks must be between 0 and 100."
            });
        }

        if (!validateNumber(data.attendance, 0, 100)) {
            return res.status(400).json({
                success: false,
                message: "Attendance must be between 0 and 100."
            });
        }

        if (!validateNumber(data.age, 1, 100)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid age."
            });
        }

        const columns = Object.keys(data);

        const placeholders = columns
            .map(() => "?")
            .join(", ");

        const values = Object.values(data);

        const sql = `
            INSERT INTO students (${columns.join(", ")})
            VALUES (${placeholders})
        `;

        const result = await query(sql, values);

        res.status(201).json({
            success: true,
            message: "Student added successfully!",
            id: result.insertId
        });

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// UPDATE STUDENT
// =============================================

app.put("/students/:id", async (req, res) => {
    try {
        const data = cleanData(req.body, studentFields);

        const columns = Object.keys(data);

        if (!columns.length) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided."
            });
        }

        if (!validateNumber(data.marks, 0, 100)) {
            return res.status(400).json({
                success: false,
                message: "Marks must be between 0 and 100."
            });
        }

        if (!validateNumber(data.attendance, 0, 100)) {
            return res.status(400).json({
                success: false,
                message: "Attendance must be between 0 and 100."
            });
        }

        const existing = await query(
            "SELECT id FROM students WHERE id = ?",
            [req.params.id]
        );

        if (!existing.length) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        const updates = columns
            .map(field => `${field} = ?`)
            .join(", ");

        const values = [
            ...Object.values(data),
            req.params.id
        ];

        await query(
            `UPDATE students SET ${updates} WHERE id = ?`,
            values
        );

        res.json({
            success: true,
            message: "Student updated successfully!"
        });

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// DELETE STUDENT
// =============================================

app.delete("/students/:id", async (req, res) => {
    try {
        const result = await query(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.json({
            success: true,
            message: "Student deleted successfully!"
        });

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// DASHBOARD SUMMARY
// =============================================

app.get("/dashboard/summary", async (req, res) => {
    try {
        const [studentStats] = await query(`
            SELECT
                COUNT(*) AS totalStudents,
                COALESCE(AVG(marks), 0) AS averageMarks,
                COALESCE(AVG(attendance), 0) AS averageAttendance
            FROM students
        `);

        const departments = await query(`
            SELECT
                COALESCE(department, 'Not Assigned') AS department,
                COUNT(*) AS total
            FROM students
            GROUP BY department
            ORDER BY total DESC
        `);

        const attendance = await query(`
            SELECT status, COUNT(*) AS total
            FROM attendance
            WHERE attendance_date = CURDATE()
            GROUP BY status
        `);

        const [feeStats] = await query(`
            SELECT
                COALESCE(SUM(amount), 0) AS totalFees,
                COALESCE(SUM(paid_amount), 0) AS collectedFees,
                COALESCE(SUM(amount - paid_amount), 0) AS pendingFees
            FROM fees
        `);

        const recentStudents = await query(`
            SELECT id, name, roll_number, department, course
            FROM students
            ORDER BY id DESC
            LIMIT 6
        `);

        const upcomingExams = await query(`
            SELECT *
            FROM exams
            WHERE exam_date >= CURDATE()
            ORDER BY exam_date ASC
            LIMIT 5
        `);

        res.json({
            success: true,

            students: {
                totalStudents: Number(studentStats.totalStudents),
                averageMarks: Number(studentStats.averageMarks),
                averageAttendance: Number(studentStats.averageAttendance)
            },

            fees: {
                totalFees: Number(feeStats.totalFees),
                collectedFees: Number(feeStats.collectedFees),
                pendingFees: Number(feeStats.pendingFees)
            },

            departments,
            attendance,
            recentStudents,
            upcomingExams
        });

    } catch (error) {
        handleError(res, error);
    }
});

// =============================================
// MODULE DATABASE FIELDS
// =============================================

const modules = {

    attendance: [
        "student_id",
        "attendance_date",
        "status",
        "remarks"
    ],

    fees: [
        "student_id",
        "fee_type",
        "amount",
        "paid_amount",
        "due_date",
        "paid_date",
        "status",
        "payment_method",
        "remarks"
    ],

    timetable: [
        "department",
        "course",
        "year_of_study",
        "semester",
        "subject",
        "faculty",
        "day_of_week",
        "start_time",
        "end_time",
        "room"
    ],

    exams: [
        "exam_name",
        "subject",
        "department",
        "year_of_study",
        "semester",
        "exam_date",
        "start_time",
        "end_time",
        "room",
        "total_marks"
    ],

    announcements: [
        "title",
        "message",
        "category",
        "priority",
        "expires_at"
    ]

};

// =============================================
// GENERATE CRUD ROUTES
// =============================================

function createCrudRoutes(route, fields) {

    const table = route;

    // GET ALL
    app.get(`/api/${route}`, async (req, res) => {
        try {
            const records = await query(
                `SELECT * FROM ${table} ORDER BY id DESC`
            );

            res.json(records);

        } catch (error) {
            handleError(res, error);
        }
    });

    // GET ONE
    app.get(`/api/${route}/:id`, async (req, res) => {
        try {
            const records = await query(
                `SELECT * FROM ${table} WHERE id = ?`,
                [req.params.id]
            );

            if (!records.length) {
                return res.status(404).json({
                    success: false,
                    message: "Record not found."
                });
            }

            res.json(records[0]);

        } catch (error) {
            handleError(res, error);
        }
    });

    // CREATE
    app.post(`/api/${route}`, async (req, res) => {
        try {
            const data = cleanData(req.body, fields);

            if (!Object.keys(data).length) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide record details."
                });
            }

            if (
                route === "attendance" &&
                !validateRequired(data, [
                    "student_id",
                    "attendance_date",
                    "status"
                ])
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Student, date and status are required."
                });
            }

            if (
                route === "fees" &&
                !validateRequired(data, [
                    "student_id",
                    "amount"
                ])
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Student and fee amount are required."
                });
            }

            if (
                route === "timetable" &&
                !validateRequired(data, [
                    "department",
                    "subject",
                    "day_of_week",
                    "start_time",
                    "end_time"
                ])
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Complete the required timetable fields."
                });
            }

            if (
                route === "exams" &&
                !validateRequired(data, [
                    "exam_name",
                    "subject",
                    "exam_date"
                ])
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Exam name, subject and date are required."
                });
            }

            if (
                route === "announcements" &&
                !validateRequired(data, [
                    "title",
                    "message"
                ])
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Announcement title and message are required."
                });
            }

            if (
                route === "fees" &&
                (
                    !validateNumber(data.amount, 0, 100000000) ||
                    !validateNumber(data.paid_amount, 0, 100000000)
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Enter valid fee amounts."
                });
            }

            const columns = Object.keys(data);

            const placeholders = columns
                .map(() => "?")
                .join(", ");

            const result = await query(
                `INSERT INTO ${table} (${columns.join(", ")})
                 VALUES (${placeholders})`,
                Object.values(data)
            );

            res.status(201).json({
                success: true,
                message: `${route} record added successfully!`,
                id: result.insertId
            });

        } catch (error) {
            handleError(res, error);
        }
    });

    // UPDATE
    app.put(`/api/${route}/:id`, async (req, res) => {
        try {
            const data = cleanData(req.body, fields);

            const columns = Object.keys(data);

            if (!columns.length) {
                return res.status(400).json({
                    success: false,
                    message: "No valid fields provided."
                });
            }

            const existing = await query(
                `SELECT id FROM ${table} WHERE id = ?`,
                [req.params.id]
            );

            if (!existing.length) {
                return res.status(404).json({
                    success: false,
                    message: "Record not found."
                });
            }

            const updates = columns
                .map(field => `${field} = ?`)
                .join(", ");

            const values = [
                ...Object.values(data),
                req.params.id
            ];

            await query(
                `UPDATE ${table} SET ${updates} WHERE id = ?`,
                values
            );

            res.json({
                success: true,
                message: `${route} record updated successfully!`
            });

        } catch (error) {
            handleError(res, error);
        }
    });

    // DELETE
    app.delete(`/api/${route}/:id`, async (req, res) => {
        try {
            const result = await query(
                `DELETE FROM ${table} WHERE id = ?`,
                [req.params.id]
            );

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Record not found."
                });
            }

            res.json({
                success: true,
                message: `${route} record deleted successfully!`
            });

        } catch (error) {
            handleError(res, error);
        }
    });

}

// Register routes
Object.entries(modules).forEach(([route, fields]) => {
    createCrudRoutes(route, fields);
});

// =============================================
// INVALID API ROUTE HANDLER
// =============================================

app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });
});

// =============================================
// FRONTEND FALLBACK
// =============================================

app.get("*", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

// =============================================
// GLOBAL ERROR HANDLER
// =============================================

app.use((error, req, res, next) => {
    console.error("Unexpected error:", error);

    res.status(500).json({
        success: false,
        message: error.message || "Unexpected server error."
    });
});

// =============================================
// START SERVER
// =============================================

app.listen(PORT, () => {
    console.log("-----------------------------------");
    console.log("🎓 CAMPUSFLOW SERVER STARTED");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("🗄️ Database: student_db");
    console.log("-----------------------------------");
});