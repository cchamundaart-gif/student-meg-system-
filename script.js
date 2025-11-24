// Admin credentials
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

// Load database
let students = JSON.parse(localStorage.getItem("students")) || [];

// ===================== STUDENT REGISTER =====================
if (document.getElementById("registerForm")) {
    document.getElementById("registerForm").addEventListener("submit", (e) => {
        e.preventDefault();

        const student = {
            id: Date.now(),
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            course: document.getElementById("course").value
        };

        students.push(student);
        localStorage.setItem("students", JSON.stringify(students));

        window.location.href = "success.html";
    });
}

// ===================== ADMIN LOGIN =====================
if (document.getElementById("adminLoginForm")) {
    document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
        e.preventDefault();

        const user = document.getElementById("adminUser").value;
        const pass = document.getElementById("adminPass").value;

        if (user === ADMIN_USER && pass === ADMIN_PASS) {
            localStorage.setItem("adminLoggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Admin Credentials!");
        }
    });
}

// ===================== DASHBOARD PAGE =====================
if (window.location.pathname.includes("dashboard.html")) {
    // Protect dashboard
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
    }

    loadTable();
}

function loadTable() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s) => {
        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.email}</td>
                <td>${s.course}</td>
                <td>
                    <button class="action-btn view" onclick="viewStudent(${s.id})">View</button>
                    <button class="action-btn edit" onclick="editStudent(${s.id})">Edit</button>
                    <button class="action-btn delete" onclick="deleteStudent(${s.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// ===================== CRUD =====================
function viewStudent(id) {
    const s = students.find(x => x.id === id);
    alert(`Name: ${s.name}
Email: ${s.email}
Course: ${s.course}`);
}

function editStudent(id) {
    const s = students.find(x => x.id === id);

    const newName = prompt("Edit name", s.name);
    const newEmail = prompt("Edit email", s.email);
    const newCourse = prompt("Edit course", s.course);

    if (!newName || !newEmail || !newCourse) return;

    s.name = newName;
    s.email = newEmail;
    s.course = newCourse;

    localStorage.setItem("students", JSON.stringify(students));
    loadTable();
}

function deleteStudent(id) {
    if (!confirm("Delete this student?")) return;

    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    loadTable();
}