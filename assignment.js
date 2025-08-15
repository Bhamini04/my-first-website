// 1. Show welcome alert on page load
window.onload = function() {
    alert("Welcome to the Skills Test!");
    updateStudentCount();
};

// 2. Form validation and feedback
const form = document.querySelector("form");
let formMsg = document.createElement("p");
formMsg.id = "formMsg";
formMsg.style.marginTop = "10px";
form.after(formMsg);

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMsg.style.color = "red";
        formMsg.textContent = "Please fill all fields!";
    } else {
        formMsg.style.color = "green";
        formMsg.textContent = "Form submitted successfully!";
    }
});

// 3. Change Theme button
const themeBtn = document.createElement("button");
themeBtn.textContent = "Change Theme";
themeBtn.className = "button";
themeBtn.style.margin = "20px auto";
themeBtn.style.display = "block";
document.body.insertBefore(themeBtn, document.querySelector("footer"));

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// 4. Student Counter
const studentTableBody = document.querySelector(".student-table tbody");
const contentTitle = document.querySelector(".content-title");
const studentCountDisplay = document.createElement("p");
studentCountDisplay.id = "studentCountDisplay";
studentCountDisplay.style.fontWeight = "bold";
studentCountDisplay.style.textAlign = "center";
contentTitle.after(studentCountDisplay);

function updateStudentCount() {
    const count = studentTableBody.querySelectorAll("tr").length;
    studentCountDisplay.textContent = `Total Students: ${count}`;
}

// 5. Add Student form
const addStudentForm = document.createElement("form");
addStudentForm.id = "addStudentForm";
addStudentForm.style.margin = "20px auto";
addStudentForm.style.maxWidth = "400px";
addStudentForm.innerHTML = `
    <h3 style="text-align:center;">Add Student</h3>
    <input type="text" id="studentName" placeholder="Name" required />
    <input type="number" id="studentAge" placeholder="Age" required />
    <input type="text" id="studentSkill" placeholder="Skill" required />
    <button type="submit" class="button">Add</button>
`;
studentCountDisplay.after(addStudentForm);

addStudentForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const age = document.getElementById("studentAge").value.trim();
    const skill = document.getElementById("studentSkill").value.trim();

    if (!name || !age || !skill) {
        alert("Please fill all student details!");
        return;
    }

    // Alternate row color
    const rowClasses = ["row-green", "row-blue", "row-red"];
    const nextClass = rowClasses[studentTableBody.querySelectorAll("tr").length % rowClasses.length];

    const newRow = document.createElement("tr");
    newRow.className = nextClass;
    newRow.innerHTML = `<td>${name}</td><td>${age}</td><td>${skill}</td>`;
    studentTableBody.appendChild(newRow);

    updateStudentCount();

    addStudentForm.reset();
});