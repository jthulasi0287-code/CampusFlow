
// =============================================
// CAMPUSFLOW - STUDENT MANAGEMENT SYSTEM
// =============================================

// IMPORTANT: Backend runs on port 3000
const API = "http://localhost:3000";

let students = [];
let attendanceRecords = [];
let feeRecords = [];
let timetableRecords = [];
let examRecords = [];
let announcementRecords = [];

let currentPage = 1;
const pageSize = 8;
let activeModule = "";
let editingId = null;
let departmentChart = null;
let toastTimer;
let dashboardData = {};

// =============================================
// COURSE AND DEPARTMENT OPTIONS
// =============================================

const courseOptions = [
    "B.E Computer Science and Engineering",
    "B.E Electronics and Communication Engineering",
    "B.E Electrical and Electronics Engineering",
    "B.E Mechanical Engineering",
    "B.E Civil Engineering",
    "B.E Biomedical Engineering",
    "B.E Mechatronics Engineering",
    "B.E Automobile Engineering",
    "B.E Aeronautical Engineering",
    "B.E Aerospace Engineering",
    "B.E Biotechnology",
    "B.E Chemical Engineering",
    "B.E Robotics and Automation",
    "B.E Instrumentation and Control Engineering",
    "B.E Electronics and Instrumentation Engineering",
    "B.E Computer Science and Design",
    "B.E Computer Science and Business Systems",
    "B.E Information Science and Engineering",
    "B.E Agricultural Engineering",
    "B.E Production Engineering",

    "B.Tech Artificial Intelligence and Data Science",
    "B.Tech Artificial Intelligence and Machine Learning",
    "B.Tech Information Technology",
    "B.Tech Computer Science and Engineering",
    "B.Tech Cyber Security",
    "B.Tech Data Science",
    "B.Tech Computer Science and Business Systems",
    "B.Tech Biotechnology",
    "B.Tech Chemical Engineering",
    "B.Tech Food Technology",
    "B.Tech Textile Technology",
    "B.Tech Agricultural Engineering",
    "B.Tech Cloud Computing",
    "B.Tech Internet of Things",
    "B.Tech Robotics and Automation",
    "B.Tech Computer Science and Design",
    "B.Tech Biomedical Engineering",
    "B.Tech Aerospace Engineering",
    "B.Tech Petroleum Engineering",
    "B.Tech Environmental Engineering",
    "B.Tech Computer Technology",
    "B.Tech Mechatronics Engineering",
    "B.Tech Automobile Engineering",
    "B.Tech Electronics and Communication Engineering",
    "B.Tech Electrical and Electronics Engineering",

    "B.Sc Computer Science",
    "B.Sc Information Technology",
    "B.Sc Mathematics",
    "B.Sc Physics",
    "B.Sc Chemistry",
    "B.Sc Statistics",
    "B.Sc Data Science",
    "B.Sc Artificial Intelligence",
    "B.Sc Biotechnology",
    "B.Sc Microbiology",
    "B.Sc Biochemistry",
    "B.Sc Computer Technology",
    "B.Sc Cyber Security",
    "B.Sc Psychology",
    "B.Sc Environmental Science",
    "B.Sc Visual Communication",
    "B.Sc Electronics",
    "B.Sc Zoology",
    "B.Sc Botany",
    "B.Sc Food Science and Technology",
    "B.Sc Game Development",

    "B.Com General",
    "B.Com Accounting and Finance",
    "B.Com Computer Applications",
    "B.Com Corporate Secretaryship",
    "B.Com Banking and Insurance",
    "B.Com Professional Accounting",
    "BBA General",
    "BBA Business Analytics",
    "BBA Computer Applications",
    "BBA International Business",

    "B.A English",
    "B.A Economics",
    "B.A History",
    "B.A Psychology",
    "B.A Political Science",
    "BCA Computer Applications",
    "BCA Cloud Computing",
    "BCA Data Science",
    "BCA Artificial Intelligence",

    "B.Arch Architecture",
    "B.Pharm Pharmacy",
    "B.Des Design",
    "B.Sc Nursing",
    "BPT Physiotherapy",
    "BHM Hotel Management",
    "B.A.LL.B Law",

    "M.E Computer Science and Engineering",
    "M.E VLSI Design",
    "M.E Communication Systems",
    "M.E Applied Electronics",
    "M.E Structural Engineering",
    "M.E Power Electronics",
    "M.E Manufacturing Engineering",
    "M.Tech Artificial Intelligence",
    "M.Tech Data Science",
    "M.Tech Information Technology",
    "M.Tech Biotechnology",
    "M.Tech Cyber Security",
    "M.Tech Computer Science",
    "M.Tech Renewable Energy",

    "M.Sc Computer Science",
    "M.Sc Information Technology",
    "M.Sc Mathematics",
    "M.Sc Physics",
    "M.Sc Chemistry",
    "M.Sc Data Science",
    "M.Sc Artificial Intelligence",
    "M.Sc Biotechnology",
    "M.Sc Microbiology",
    "M.Sc Psychology",
    "M.Sc Statistics",
    "MCA Computer Applications",
    "MCA Data Science",

    "MBA General",
    "MBA Finance",
    "MBA Marketing",
    "MBA Human Resources",
    "MBA Business Analytics",
    "MBA International Business",
    "M.Com General",
    "M.Com Accounting and Finance",

    "M.Arch Architecture",
    "M.Pharm Pharmacy",
    "LL.M Law",

    "Diploma in Computer Engineering",
    "Diploma in Information Technology",
    "Diploma in Mechanical Engineering",
    "Diploma in Civil Engineering",
    "Diploma in Electronics and Communication Engineering",
    "Diploma in Electrical and Electronics Engineering",
    "Diploma in Automobile Engineering",
    "Diploma in Artificial Intelligence",
    "Diploma in Computer Applications",
    "Diploma in Business Management"
];

const departments = [
    "Artificial Intelligence and Data Science",
    "Artificial Intelligence and Machine Learning",
    "Computer Science and Engineering",
    "Information Technology",
    "Computer Science and Business Systems",
    "Cyber Security",
    "Computer Science and Design",
    "Electronics and Communication Engineering",
    "Electrical and Electronics Engineering",
    "Electronics and Instrumentation Engineering",
    "Mechanical Engineering",
    "Mechatronics Engineering",
    "Civil Engineering",
    "Biomedical Engineering",
    "Biotechnology",
    "Chemical Engineering",
    "Automobile Engineering",
    "Aeronautical Engineering",
    "Aerospace Engineering",
    "Robotics and Automation",
    "Food Technology",
    "Textile Technology",
    "Agricultural Engineering",
    "Petroleum Engineering",
    "Mining Engineering",
    "Marine Engineering",
    "Production Engineering",
    "Industrial Engineering",
    "Instrumentation and Control Engineering",
    "Environmental Engineering",
    "Metallurgical Engineering",
    "Information Science and Engineering",
    "Computer Technology",
    "Internet of Things",
    "Cloud Computing",
    "Game Development",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Statistics",
    "Computer Science",
    "Microbiology",
    "Biochemistry",
    "Zoology",
    "Botany",
    "Psychology",
    "English",
    "Economics",
    "Commerce",
    "Accounting and Finance",
    "Business Administration",
    "Management Studies",
    "Visual Communication",
    "Architecture",
    "Pharmacy",
    "Nursing",
    "Physiotherapy",
    "Hotel Management",
    "Law",
    "Design"
];

const $ = id => document.getElementById(id);

// =============================================
// COMMON FUNCTIONS
// =============================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function dateText(value) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return String(value);
    }

    return date.toLocaleDateString("en-IN");
}

function dateInput(value) {
    if (!value) return "";
    return String(value).slice(0, 10);
}

function showToast(message, error = false) {
    const toast = $("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.className = "toast show" + (error ? " error" : "");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.className = "toast";
    }, 3000);
}

async function apiRequest(url, options = {}) {
    const response = await fetch(API + url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed (${response.status})`
        );
    }

    return data;
}

function statusBadge(status) {
    const safe = escapeHTML(status || "Unknown");

    const cssStatus = String(status || "")
        .toLowerCase()
        .replace(/\s+/g, "-");

    return `<span class="status-badge ${cssStatus}">${safe}</span>`;
}

function actionButtons(module, id) {
    return `
        <button class="action-btn"
            data-action="edit"
            data-module="${module}"
            data-id="${id}">✏ Edit</button>

        <button class="action-btn delete"
            data-action="delete"
            data-module="${module}"
            data-id="${id}">🗑 Delete</button>
    `;
}

function getStudentName(id) {
    const student = students.find(
        s => Number(s.id) === Number(id)
    );

    return student ? student.name : `Student #${id}`;
}

function on(id, event, handler) {
    const element = $(id);
    if (element) element.addEventListener(event, handler);
}

// =============================================
// DATABASE CONNECTION
// =============================================

async function checkConnection() {
    try {
        await apiRequest("/api/health");

        if ($("connectionDot")) {
            $("connectionDot").className = "connection-dot online";
        }

        if ($("connectionText")) {
            $("connectionText").textContent = "Database connected";
        }

        return true;

    } catch (error) {
        if ($("connectionDot")) {
            $("connectionDot").className = "connection-dot offline";
        }

        if ($("connectionText")) {
            $("connectionText").textContent = "Database offline";
        }

        console.error("Connection error:", error);
        return false;
    }
}

// =============================================
// LOAD ALL DATA
// =============================================

async function loadAllData() {
    const requests = await Promise.allSettled([
        apiRequest("/students"),
        apiRequest("/api/attendance"),
        apiRequest("/api/fees"),
        apiRequest("/api/timetable"),
        apiRequest("/api/exams"),
        apiRequest("/api/announcements"),
        apiRequest("/dashboard/summary")
    ]);

    const names = [
        "Students",
        "Attendance",
        "Fees",
        "Timetable",
        "Examinations",
        "Announcements",
        "Dashboard"
    ];

    const errors = [];

    const assign = (index, setter) => {
        if (requests[index].status === "fulfilled") {
            const result = requests[index].value;

            setter(
                Array.isArray(result)
                    ? result
                    : (result.data || [])
            );
        } else {
            errors.push(
                names[index] + ": " +
                (requests[index].reason?.message || "Unable to load")
            );
        }
    };

    assign(0, data => students = data);
    assign(1, data => attendanceRecords = data);
    assign(2, data => feeRecords = data);
    assign(3, data => timetableRecords = data);
    assign(4, data => examRecords = data);
    assign(5, data => announcementRecords = data);

    if (requests[6].status === "fulfilled") {
        dashboardData = requests[6].value || {};
        renderDashboard(dashboardData);
    } else {
        errors.push(
            "Dashboard: " +
            (requests[6].reason?.message || "Unable to load")
        );
    }

    renderStudents();
    renderAttendance();
    renderFees();
    renderTimetable();
    renderExams();
    renderAnnouncements();
    renderReports();
    updateDepartmentFilter();

    if (errors.length) {
        console.error(errors);
        showToast(errors[0], true);
    }
}

// =============================================
// DASHBOARD
// =============================================

function renderDashboard(data = dashboardData) {
    const s = data.students || {};
    const f = data.fees || {};

    if ($("totalStudents")) {
        $("totalStudents").textContent =
            Number(s.totalStudents || 0).toLocaleString("en-IN");
    }

    if ($("averageMarks")) {
        $("averageMarks").textContent =
            Number(s.averageMarks || 0).toFixed(1) + "%";
    }

    if ($("averageAttendance")) {
        $("averageAttendance").textContent =
            Number(s.averageAttendance || 0).toFixed(1) + "%";
    }

    if ($("pendingFees")) {
        $("pendingFees").textContent = money(f.pendingFees);
    }

    if ($("totalFees")) {
        $("totalFees").textContent = money(f.totalFees);
    }

    if ($("collectedFees")) {
        $("collectedFees").textContent = money(f.collectedFees);
    }

    if ($("feePendingSmall")) {
        $("feePendingSmall").textContent = money(f.pendingFees);
    }

    if ($("feeTotalCard")) {
        $("feeTotalCard").textContent = money(f.totalFees);
    }

    if ($("feeCollectedCard")) {
        $("feeCollectedCard").textContent = money(f.collectedFees);
    }

    if ($("feePendingCard")) {
        $("feePendingCard").textContent = money(f.pendingFees);
    }

    const percentage = Number(f.totalFees) > 0
        ? Number(f.collectedFees) / Number(f.totalFees) * 100
        : 0;

    if ($("feeProgressBar")) {
        $("feeProgressBar").style.width =
            Math.min(percentage, 100) + "%";
    }

    renderDepartmentChart(data.departments || []);
    renderRecentStudents(data.recentStudents || []);
    renderAttendanceSnapshot(data.attendance || []);
    renderUpcomingExams(data.upcomingExams || []);
}

function renderDepartmentChart(list) {
    const canvas = $("departmentChart");

    if (!canvas || typeof Chart === "undefined") return;

    if (departmentChart) {
        departmentChart.destroy();
    }

    departmentChart = new Chart(canvas, {
        type: "doughnut",

        data: {
            labels: list.map(d => d.department || "Other"),

            datasets: [{
                data: list.map(d => Number(d.total)),

                backgroundColor: [
                    "#713bd1", "#3478e8", "#21a67a",
                    "#f0a43a", "#e36c9b", "#8d91e9",
                    "#20a5b5", "#bd70d6", "#7584a8"
                ],

                borderWidth: 2,
                borderColor: "#ffffff"
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        color: "#252033",
                        padding: 16
                    }
                }
            }
        }
    });
}

function renderRecentStudents(list) {
    const element = $("recentStudents");
    if (!element) return;

    element.innerHTML = list.length
        ? list.map(s => `
            <div class="recent-item">
                <div class="recent-person">
                    <div class="person-avatar">
                        ${escapeHTML((s.name || "?")[0].toUpperCase())}
                    </div>

                    <div>
                        <strong>${escapeHTML(s.name)}</strong>
                        <small>
                            ${escapeHTML(s.roll_number || "No roll number")} ·
                            ${escapeHTML(s.department || "No department")}
                        </small>
                    </div>
                </div>

                <span class="status-badge">New</span>
            </div>
        `).join("")
        : '<p class="empty-state">No students registered yet.</p>';
}

function renderAttendanceSnapshot(list) {
    const element = $("attendanceSnapshot");
    if (!element) return;

    const labels = {
        Present: "🟢 Present",
        Absent: "🔴 Absent",
        Late: "🟠 Late",
        Leave: "🔵 Leave"
    };

    element.innerHTML = list.length
        ? list.map(item => `
            <div class="snapshot-item">
                <span>
                    ${labels[item.status] || escapeHTML(item.status)}
                </span>
                <strong>${Number(item.total)}</strong>
            </div>
        `).join("")
        : '<p class="empty-state">No attendance records for today.</p>';
}

function renderUpcomingExams(list) {
    const element = $("upcomingExams");
    if (!element) return;

    element.innerHTML = list.length
        ? list.map(e => `
            <div class="upcoming-item">
                <div>
                    <strong>${escapeHTML(e.exam_name)}</strong>
                    <div class="muted-text">
                        ${escapeHTML(e.subject)} ·
                        ${escapeHTML(e.department)}
                    </div>
                </div>

                <span class="status-badge">
                    ${dateText(e.exam_date)}
                </span>
            </div>
        `).join("")
        : '<p class="empty-state">No upcoming examinations scheduled.</p>';
}

// =============================================
// STUDENTS
// =============================================

function updateDepartmentFilter() {
    const select = $("departmentFilter");
    if (!select) return;

    const current = select.value;

    const list = [...new Set(
        students.map(s => s.department).filter(Boolean)
    )].sort();

    select.innerHTML =
        '<option value="">All Departments</option>' +
        list.map(d => `
            <option value="${escapeHTML(d)}">
                ${escapeHTML(d)}
            </option>
        `).join("");

    select.value = current;
}

function renderStudents() {
    const table = $("studentsTable");
    if (!table) return;

    const search = ($("studentSearch")?.value || "").toLowerCase();
    const department = $("departmentFilter")?.value || "";

    const filtered = students.filter(s => {
        const text = [
            s.name,
            s.email,
            s.roll_number,
            s.course,
            s.department
        ].join(" ").toLowerCase();

        return text.includes(search) &&
            (!department || s.department === department);
    });

    const totalPages = Math.max(
        1,
        Math.ceil(filtered.length / pageSize)
    );

    currentPage = Math.max(1, Math.min(currentPage, totalPages));

    const start = (currentPage - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    table.innerHTML = items.length
        ? items.map(s => `
            <tr>
                <td>
                    <strong>${escapeHTML(s.name)}</strong><br>
                    <small>${escapeHTML(s.email)}</small>
                </td>

                <td>${escapeHTML(s.roll_number || "—")}</td>
                <td>${escapeHTML(s.department || "—")}</td>
                <td>${escapeHTML(s.course || "—")}</td>
                <td>${escapeHTML(s.year_of_study || "—")}</td>
                <td>${Number(s.marks || 0).toFixed(1)}%</td>
                <td>${Number(s.attendance || 0).toFixed(1)}%</td>
                <td>${actionButtons("students", s.id)}</td>
            </tr>
        `).join("")
        : '<tr><td colspan="8" class="empty-state">No matching students found.</td></tr>';

    if ($("studentCount")) {
        $("studentCount").textContent =
            `${filtered.length} students · Page ${currentPage} of ${totalPages}`;
    }

    if ($("previousStudentPage")) {
        $("previousStudentPage").disabled = currentPage <= 1;
    }

    if ($("nextStudentPage")) {
        $("nextStudentPage").disabled = currentPage >= totalPages;
    }
}

// =============================================
// ATTENDANCE
// =============================================

function renderAttendance() {
    const table = $("attendanceTable");
    if (!table) return;

    const date = $("attendanceDateFilter")?.value || "";
    const status = $("attendanceStatusFilter")?.value || "";

    const filtered = attendanceRecords.filter(a =>
        (!date || dateInput(a.attendance_date) === date) &&
        (!status || a.status === status)
    );

    table.innerHTML = filtered.length
        ? filtered.map(a => `
            <tr>
                <td>
                    ${escapeHTML(getStudentName(a.student_id))}
                    <small>(#${a.student_id})</small>
                </td>

                <td>${dateText(a.attendance_date)}</td>
                <td>${statusBadge(a.status)}</td>
                <td>${escapeHTML(a.remarks || "—")}</td>
                <td>${actionButtons("attendance", a.id)}</td>
            </tr>
        `).join("")
        : '<tr><td colspan="5" class="empty-state">No attendance records found.</td></tr>';
}

// =============================================
// FEES
// =============================================

function renderFees() {
    const table = $("feesTable");
    if (!table) return;

    const search = ($("feeSearch")?.value || "").toLowerCase();
    const status = $("feeStatusFilter")?.value || "";

    const filtered = feeRecords.filter(f => {
        const text =
            `${getStudentName(f.student_id)} ${f.student_id} ${f.fee_type} ${f.payment_method || ""}`.toLowerCase();

        return text.includes(search) &&
            (!status || f.status === status);
    });

    table.innerHTML = filtered.length
        ? filtered.map(f => `
            <tr>
                <td>
                    ${escapeHTML(getStudentName(f.student_id))}
                    <small>(#${f.student_id})</small>
                </td>

                <td>${escapeHTML(f.fee_type)}</td>
                <td>${money(f.amount)}</td>
                <td>${money(f.paid_amount)}</td>
                <td>${money(Number(f.amount) - Number(f.paid_amount))}</td>
                <td>${dateText(f.due_date)}</td>
                <td>${statusBadge(f.status)}</td>
                <td>${actionButtons("fees", f.id)}</td>
            </tr>
        `).join("")
        : '<tr><td colspan="8" class="empty-state">No fee records found.</td></tr>';
}

// =============================================
// TIMETABLE
// =============================================

function renderTimetable() {
    const table = $("timetableTable");
    if (!table) return;

    const day = $("timetableDayFilter")?.value || "";

    const filtered = timetableRecords.filter(t =>
        !day || t.day_of_week === day
    );

    table.innerHTML = filtered.length
        ? filtered.map(t => `
            <tr>
                <td>${escapeHTML(t.day_of_week)}</td>
                <td>${escapeHTML(t.start_time)} – ${escapeHTML(t.end_time)}</td>
                <td><strong>${escapeHTML(t.subject)}</strong></td>
                <td>${escapeHTML(t.faculty || "—")}</td>
                <td>${escapeHTML(t.department || "—")}</td>
                <td>${escapeHTML(t.room || "—")}</td>
                <td>${actionButtons("timetable", t.id)}</td>
            </tr>
        `).join("")
        : '<tr><td colspan="7" class="empty-state">No timetable entries found.</td></tr>';
}

// =============================================
// EXAMS
// =============================================

function renderExams() {
    const table = $("examsTable");
    if (!table) return;

    table.innerHTML = examRecords.length
        ? examRecords.map(e => `
            <tr>
                <td><strong>${escapeHTML(e.exam_name)}</strong></td>
                <td>${escapeHTML(e.subject)}</td>
                <td>${escapeHTML(e.department)}</td>
                <td>${dateText(e.exam_date)}</td>
                <td>${escapeHTML(e.start_time || "—")}</td>
                <td>${escapeHTML(e.room || "—")}</td>
                <td>${actionButtons("exams", e.id)}</td>
            </tr>
        `).join("")
        : '<tr><td colspan="7" class="empty-state">No examinations scheduled.</td></tr>';
}

// =============================================
// ANNOUNCEMENTS
// =============================================

function renderAnnouncements() {
    const element = $("announcementsList");
    if (!element) return;

    element.innerHTML = announcementRecords.length
        ? announcementRecords.map(a => `
            <article class="announcement-card">
                ${statusBadge(a.priority)}

                <h3>📢 ${escapeHTML(a.title)}</h3>
                <p>${escapeHTML(a.message)}</p>

                <div class="announcement-meta">
                    <small class="muted-text">
                        ${escapeHTML(a.category || "General")} ·
                        ${dateText(a.published_at || a.expires_at)}
                    </small>

                    <div>
                        ${actionButtons("announcements", a.id)}
                    </div>
                </div>
            </article>
        `).join("")
        : '<div class="panel empty-state">No announcements yet. Create your first campus update!</div>';
}

// =============================================
// REPORTS
// =============================================

function renderReports() {
    const total = students.length;

    const avgMarks = total
        ? students.reduce(
            (sum, s) => sum + Number(s.marks || 0), 0
        ) / total
        : 0;

    const avgAttendance = total
        ? students.reduce(
            (sum, s) => sum + Number(s.attendance || 0), 0
        ) / total
        : 0;

    const pending = feeRecords.reduce(
        (sum, f) =>
            sum + Number(f.amount || 0) - Number(f.paid_amount || 0),
        0
    );

    if ($("reportStudents")) $("reportStudents").textContent = total;
    if ($("reportMarks")) $("reportMarks").textContent = avgMarks.toFixed(1) + "%";
    if ($("reportAttendance")) $("reportAttendance").textContent = avgAttendance.toFixed(1) + "%";
    if ($("reportFees")) $("reportFees").textContent = money(pending);

    const grouped = {};

    students.forEach(s => {
        const department = s.department || "Not Assigned";
        grouped[department] = (grouped[department] || 0) + 1;
    });

    if ($("departmentReport")) {
        $("departmentReport").innerHTML = Object.keys(grouped).length
            ? Object.entries(grouped).map(([name, count]) => `
                <div class="report-department">
                    <strong>${escapeHTML(name)}</strong>
                    <span>${count} students</span>
                </div>
            `).join("")
            : '<p class="empty-state">No department information available.</p>';
    }
}

// =============================================
// FORM FIELD GENERATOR
// =============================================

const field = (name, label, type = "text", options = {}) => ({
    name,
    label,
    type,
    ...options
});

const formDefinitions = {
    students: [
        field("name", "Full Name", "text", { required: true }),
        field("roll_number", "Roll Number", "text", { required: true }),
        field("email", "Email Address", "email", { required: true }),
        field("phone", "Phone Number", "tel"),
        field("age", "Age", "number"),

        field("gender", "Gender", "select", {
            options: ["Male", "Female", "Other"]
        }),

        field("course", "Course", "course", { required: true }),
        field("department", "Department", "department", { required: true }),

        field("year_of_study", "Year of Study", "select", {
            options: ["1", "2", "3", "4"]
        }),

        field("semester", "Semester", "select", {
            options: ["1", "2", "3", "4", "5", "6", "7", "8"]
        }),

        field("marks", "Marks (%)", "number", {
            min: 0, max: 100, step: "0.01"
        }),

        field("attendance", "Attendance (%)", "number", {
            min: 0, max: 100, step: "0.01"
        }),

        field("blood_group", "Blood Group", "select", {
            options: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
        }),

        field("date_of_birth", "Date of Birth", "date"),

        field("address", "Address", "textarea", { full: true })
    ],

    attendance: [
        field("student_id", "Student", "student", { required: true }),
        field("attendance_date", "Attendance Date", "date", { required: true }),

        field("status", "Status", "select", {
            required: true,
            options: ["Present", "Absent", "Late", "Leave"]
        }),

        field("remarks", "Remarks", "textarea", { full: true })
    ],

    fees: [
        field("student_id", "Student", "student", { required: true }),

        field("fee_type", "Fee Type", "select", {
            required: true,
            options: [
                "Tuition Fees", "Semester Fees", "Examination Fees",
                "Library Fees", "Transport Fees", "Hostel Fees",
                "Laboratory Fees", "Sports Fees", "Other"
            ]
        }),

        field("amount", "Total Amount", "number", {
            required: true, min: 0, step: "0.01"
        }),

        field("paid_amount", "Paid Amount", "number", {
            min: 0, step: "0.01"
        }),

        field("due_date", "Due Date", "date"),
        field("paid_date", "Payment Date", "date"),

        field("payment_method", "Payment Method", "select", {
            options: ["Cash", "UPI", "Card", "Bank Transfer", "Other"]
        }),

        field("status", "Payment Status", "select", {
            options: ["Pending", "Partial", "Paid"]
        }),

        field("remarks", "Remarks", "textarea", { full: true })
    ],

    timetable: [
        field("course", "Course", "course"),
        field("department", "Department", "department", { required: true }),

        field("year_of_study", "Year", "select", {
            options: ["1", "2", "3", "4"]
        }),

        field("semester", "Semester", "select", {
            options: ["1", "2", "3", "4", "5", "6", "7", "8"]
        }),

        field("subject", "Subject", "text", { required: true }),
        field("faculty", "Faculty Name", "text"),

        field("day_of_week", "Day", "select", {
            required: true,
            options: [
                "Monday", "Tuesday", "Wednesday",
                "Thursday", "Friday", "Saturday"
            ]
        }),

        field("start_time", "Start Time", "time", { required: true }),
        field("end_time", "End Time", "time", { required: true }),
        field("room", "Classroom", "text")
    ],

    exams: [
        field("exam_name", "Examination Name", "text", { required: true }),
        field("subject", "Subject", "text", { required: true }),
        field("department", "Department", "department", { required: true }),

        field("year_of_study", "Year", "select", {
            options: ["1", "2", "3", "4"]
        }),

        field("semester", "Semester", "select", {
            options: ["1", "2", "3", "4", "5", "6", "7", "8"]
        }),

        field("exam_date", "Exam Date", "date", { required: true }),
        field("start_time", "Start Time", "time"),
        field("end_time", "End Time", "time"),
        field("room", "Examination Hall", "text"),

        field("total_marks", "Maximum Marks", "number", { min: 0 })
    ],

    announcements: [
        field("title", "Announcement Title", "text", { required: true }),

        field("category", "Category", "select", {
            options: [
                "General", "Academic", "Events",
                "Examination", "Fees", "Holiday"
            ]
        }),

        field("priority", "Priority", "select", {
            options: ["Normal", "Important", "Urgent"]
        }),

        field("expires_at", "Expiry Date", "date"),

        field("message", "Announcement Message", "textarea", {
            required: true, full: true
        })
    ]
};

// =============================================
// DROPDOWN HELPERS
// =============================================

function getCourseOptionHTML(selectedCourse = "") {
    return `
        <option value="">Select Course</option>
        ${courseOptions.map(course => `
            <option value="${escapeHTML(course)}"
                ${course === selectedCourse ? "selected" : ""}>
                ${escapeHTML(course)}
            </option>
        `).join("")}
    `;
}

function populateCourseDropdown(select, selected = "") {
    if (!select) return;
    select.innerHTML = getCourseOptionHTML(selected);
    select.disabled = false;
}

function populateDepartmentDropdown(select, selected = "") {
    if (!select) return;

    select.innerHTML = `
        <option value="">Select Department</option>
        ${departments.map(department => `
            <option value="${escapeHTML(department)}"
                ${department === selected ? "selected" : ""}>
                ${escapeHTML(department)}
            </option>
        `).join("")}
    `;
}

// =============================================
// FORM RENDERING
// =============================================

function renderForm(module, record = {}) {
    const fields = formDefinitions[module];

    if (!fields) {
        showToast("Invalid form module.", true);
        return;
    }

    $("formFields").innerHTML = fields.map(f => {
        const value = record[f.name] ?? "";
        const fullClass = f.full ? "full" : "";
        const required = f.required ? "required" : "";

        let input = "";

        if (f.type === "select") {
            input = `
                <select class="form-control" name="${f.name}" ${required}>
                    <option value="">Select ${escapeHTML(f.label)}</option>
                    ${f.options.map(option => `
                        <option value="${escapeHTML(option)}"
                            ${String(value) === String(option) ? "selected" : ""}>
                            ${escapeHTML(option)}
                        </option>
                    `).join("")}
                </select>
            `;
        } else if (f.type === "course") {
            input = `
                <select class="form-control course-select"
                    name="${f.name}" ${required}>
                    ${getCourseOptionHTML(String(value))}
                </select>
            `;
        } else if (f.type === "department") {
            input = `
                <select class="form-control department-select"
                    name="${f.name}" ${required}>
                    <option value="">Select Department</option>
                    ${departments.map(department => `
                        <option value="${escapeHTML(department)}"
                            ${String(value) === department ? "selected" : ""}>
                            ${escapeHTML(department)}
                        </option>
                    `).join("")}
                </select>
            `;
        } else if (f.type === "student") {
            input = `
                <select class="form-control" name="${f.name}" required>
                    <option value="">Select Student</option>
                    ${students.map(s => `
                        <option value="${s.id}"
                            ${Number(value) === Number(s.id) ? "selected" : ""}>
                            ${escapeHTML(s.name)}
                            (${escapeHTML(s.roll_number || s.id)})
                        </option>
                    `).join("")}
                </select>
            `;
        } else if (f.type === "textarea") {
            input = `
                <textarea class="form-control"
                    name="${f.name}" ${required}>${escapeHTML(value)}</textarea>
            `;
        } else {
            input = `
                <input class="form-control"
                    type="${f.type}"
                    name="${f.name}"
                    value="${escapeHTML(value)}"
                    ${required}
                    ${f.min !== undefined ? `min="${f.min}"` : ""}
                    ${f.max !== undefined ? `max="${f.max}"` : ""}
                    ${f.step ? `step="${f.step}"` : ""}>
            `;
        }

        return `
            <div class="form-field ${fullClass}">
                <label>
                    ${escapeHTML(f.label)}
                    ${f.required ? " *" : ""}
                </label>
                ${input}
            </div>
        `;
    }).join("");

    populateDepartmentDropdown(
        $("formFields").querySelector('select[name="department"]'),
        record.department || ""
    );

    populateCourseDropdown(
        $("formFields").querySelector('select[name="course"]'),
        record.course || ""
    );
}

// =============================================
// MODAL
// =============================================

function openModal(module, record = null) {
    activeModule = module;
    editingId = record ? record.id : null;

    const names = {
        students: "Student",
        attendance: "Attendance",
        fees: "Fee Record",
        timetable: "Timetable Entry",
        exams: "Examination",
        announcements: "Announcement"
    };

    $("modalTitle").textContent =
        `${record ? "Edit" : "Add"} ${names[module]}`;

    $("saveRecord").textContent =
        record ? "Update Record" : "Save Record";

    renderForm(module, record || {});
    $("modalBackdrop").classList.add("show");
}

function closeModal() {
    $("modalBackdrop")?.classList.remove("show");
    $("recordForm")?.reset();

    editingId = null;
    activeModule = "";
}

// =============================================
// SAVE RECORD
// =============================================

on("recordForm", "submit", async event => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    Object.keys(data).forEach(key => {
        if (data[key] === "") data[key] = null;
    });

    if (activeModule === "students") {
        if (!data.department || !departments.includes(data.department)) {
            showToast("Please select a valid department.", true);
            return;
        }

        if (!data.course || !courseOptions.includes(data.course)) {
            showToast("Please select a valid course.", true);
            return;
        }

        if (data.marks !== null &&
            (Number(data.marks) < 0 || Number(data.marks) > 100)) {
            showToast("Marks must be between 0 and 100.", true);
            return;
        }

        if (data.attendance !== null &&
            (Number(data.attendance) < 0 || Number(data.attendance) > 100)) {
            showToast("Attendance must be between 0 and 100.", true);
            return;
        }
    }

    if (activeModule === "timetable") {
        if (!data.department || !departments.includes(data.department)) {
            showToast("Please select a valid department.", true);
            return;
        }

        if (data.course && !courseOptions.includes(data.course)) {
            showToast("Please select a valid course.", true);
            return;
        }

        if (data.start_time && data.end_time &&
            data.start_time >= data.end_time) {
            showToast("End time must be after start time.", true);
            return;
        }
    }

    if (activeModule === "fees") {
        const amount = Number(data.amount || 0);
        const paid = Number(data.paid_amount || 0);

        if (paid > amount) {
            showToast("Paid amount cannot exceed total amount.", true);
            return;
        }

        if (paid < 0 || amount < 0) {
            showToast("Fee amounts cannot be negative.", true);
            return;
        }

        data.status = paid === 0
            ? "Pending"
            : paid >= amount
                ? "Paid"
                : "Partial";
    }

    const module = activeModule;
    const id = editingId;

    if (!module) {
        showToast("Please select a module.", true);
        return;
    }

    const endpoint = module === "students"
        ? "/students"
        : `/api/${module}`;

    const url = id ? `${endpoint}/${id}` : endpoint;

    try {
        $("saveRecord").disabled = true;
        $("saveRecord").textContent = "Saving...";

        await apiRequest(url, {
            method: id ? "PUT" : "POST",
            body: JSON.stringify(data)
        });

        closeModal();
        await loadAllData();

        showToast(
            id
                ? "Record updated successfully! ✨"
                : "Record added successfully! 🎉"
        );

    } catch (error) {
        console.error("Save error:", error);
        showToast(error.message, true);

    } finally {
        $("saveRecord").disabled = false;
        $("saveRecord").textContent =
            id ? "Update Record" : "Save Record";
    }
});

// =============================================
// EDIT AND DELETE
// =============================================

document.addEventListener("click", async event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;
    const module = button.dataset.module;
    const id = button.dataset.id;

    if (!module || !id) return;

    const recordsMap = {
        students,
        attendance: attendanceRecords,
        fees: feeRecords,
        timetable: timetableRecords,
        exams: examRecords,
        announcements: announcementRecords
    };

    const records = recordsMap[module];
    if (!records) return;

    const record = records.find(
        item => String(item.id) === String(id)
    );

    if (!record) {
        showToast("Record not found!", true);
        return;
    }

    if (action === "edit") {
        openModal(module, record);
        return;
    }

    if (action === "delete") {
        const confirmed = confirm(
            `Are you sure you want to delete this ${module} record?`
        );

        if (!confirmed) return;

        try {
            const endpoint = module === "students"
                ? `/students/${id}`
                : `/api/${module}/${id}`;

            await apiRequest(endpoint, { method: "DELETE" });

            await loadAllData();
            showToast("Record deleted successfully!");

        } catch (error) {
            console.error("Delete error:", error);
            showToast(error.message || "Delete failed!", true);
        }
    }
});

// =============================================
// PAGE NAVIGATION
// =============================================

const pageNames = {
    dashboard: "Dashboard",
    students: "Students",
    attendance: "Attendance",
    fees: "Fees Management",
    timetable: "Timetable",
    exams: "Examinations",
    announcements: "Announcements",
    reports: "Reports"
};

function showPage(page) {
    if (!pageNames[page]) return;

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");

        if (
            section.id === `${page}Page` ||
            section.id === page
        ) {
            section.classList.add("active");
        }
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");

        if (
            link.dataset.page === page ||
            link.getAttribute("href") === `#${page}`
        ) {
            link.classList.add("active");
        }
    });

    if ($("pageHeading")) {
        $("pageHeading").textContent = pageNames[page];
    }

    if ($("breadcrumbPage")) {
        $("breadcrumbPage").textContent = pageNames[page];
    }

    activeModule = page;

    $("sidebar")?.classList.remove("open");

    if (page === "dashboard") renderDashboard(dashboardData);
    if (page === "students") renderStudents();
    if (page === "attendance") renderAttendance();
    if (page === "fees") renderFees();
    if (page === "timetable") renderTimetable();
    if (page === "exams") renderExams();
    if (page === "announcements") renderAnnouncements();
    if (page === "reports") renderReports();
}

document.addEventListener("click", event => {
    const link = event.target.closest(".nav-link, [data-go]");
    if (!link) return;

    const page = link.dataset.page || link.dataset.go;
    if (!page) return;

    event.preventDefault();
    showPage(page);
});

// =============================================
// ADD BUTTONS
// =============================================

on("addStudentBtn", "click", () => openModal("students"));
on("addAttendanceBtn", "click", () => openModal("attendance"));
on("addFeeBtn", "click", () => openModal("fees"));
on("addTimetableBtn", "click", () => openModal("timetable"));
on("addExamBtn", "click", () => openModal("exams"));
on("addAnnouncementBtn", "click", () => openModal("announcements"));

// =============================================
// MODAL CONTROLS
// =============================================

on("closeModal", "click", closeModal);
on("cancelModal", "click", closeModal);

on("modalBackdrop", "click", event => {
    if (event.target.id === "modalBackdrop") {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

// =============================================
// SIDEBAR
// =============================================

on("menuBtn", "click", () => {
    $("sidebar")?.classList.toggle("open");
});

// =============================================
// REFRESH
// =============================================

on("refreshBtn", "click", async () => {
    const button = $("refreshBtn");

    if (button) button.disabled = true;

    try {
        await checkConnection();
        await loadAllData();
        showToast("CampusFlow data refreshed!");

    } catch (error) {
        console.error(error);
        showToast("Unable to refresh data!", true);

    } finally {
        if (button) button.disabled = false;
    }
});

// =============================================
// STUDENT SEARCH AND FILTER
// =============================================

on("studentSearch", "input", () => {
    currentPage = 1;
    renderStudents();
});

on("departmentFilter", "change", () => {
    currentPage = 1;
    renderStudents();
});

// =============================================
// ATTENDANCE FILTERS
// =============================================

on("attendanceDateFilter", "change", renderAttendance);
on("attendanceStatusFilter", "change", renderAttendance);

// =============================================
// FEE FILTERS
// =============================================

on("feeSearch", "input", renderFees);
on("feeStatusFilter", "change", renderFees);

// =============================================
// TIMETABLE FILTER
// =============================================

on("timetableDayFilter", "change", renderTimetable);

// =============================================
// PAGINATION - CORRECT HTML IDs
// =============================================

on("previousStudentPage", "click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderStudents();
    }
});

on("nextStudentPage", "click", () => {
    currentPage++;
    renderStudents();
});

// =============================================
// CSV EXPORT
// =============================================

function downloadCSV(filename, rows) {
    if (!rows || rows.length === 0) {
        showToast("No records available to export!", true);
        return;
    }

    const headers = Object.keys(rows[0]);

    const escapeCSV = value => {
        if (value === null || value === undefined) return "";
        return `"${String(value).replace(/"/g, '""')}"`;
    };

    const csvContent = [
        headers.map(escapeCSV).join(","),
        ...rows.map(row =>
            headers.map(header => escapeCSV(row[header])).join(",")
        )
    ].join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    showToast("CSV exported successfully!");
}

// Export students
on("exportStudents", "click", () => {
    const exportData = students.map(student => ({
        Name: student.name,
        RollNumber: student.roll_number,
        Email: student.email,
        Phone: student.phone,
        Department: student.department,
        Course: student.course,
        Year: student.year_of_study,
        Semester: student.semester,
        Marks: student.marks,
        Attendance: student.attendance
    }));

    downloadCSV("CampusFlow_Students.csv", exportData);
});

// Export report
on("exportReport", "click", () => {
    const exportData = students.map(student => ({
        Name: student.name,
        RollNumber: student.roll_number,
        Email: student.email,
        Department: student.department,
        Course: student.course,
        Marks: student.marks,
        Attendance: student.attendance
    }));

    downloadCSV("CampusFlow_Report.csv", exportData);
});

// =============================================
// PRINT REPORT
// =============================================

on("printReport", "click", () => {
    window.print();
});

// =============================================
// TODAY'S DATE
// =============================================

if ($("todayDate")) {
    $("todayDate").textContent = new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

// =============================================
// DEFAULT ATTENDANCE DATE
// =============================================

const attendanceDate = $("attendanceDateFilter");

if (attendanceDate && !attendanceDate.value) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    attendanceDate.value = localDate;
}

// =============================================
// INITIALIZE CAMPUSFLOW
// =============================================

async function startCampusFlow() {
    try {
        const connected = await checkConnection();

        if (!connected) {
            showToast(
                "Backend connection failed. Start your server first.",
                true
            );
            return;
        }

        await loadAllData();
        showPage("dashboard");

        console.log("🎓 CampusFlow initialized successfully!");

    } catch (error) {
        console.error("CampusFlow initialization error:", error);

        showToast(
            "Unable to initialize CampusFlow. Check your backend connection.",
            true
        );
    }
}

// =============================================
// START WHEN PAGE IS READY
// =============================================

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startCampusFlow);
} else {
    startCampusFlow();
}
