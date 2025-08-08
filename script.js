const container = document.querySelector(".container");

// Student form HTML
const studentForm = `
  <div class="heading">
    <h1>Student Login</h1>
  </div>
  <div class="student">
    <input type="number" name="studentID" placeholder="Enter your Student ID">
    <input type="password" name="password" placeholder="Enter your Password">
    <select name="stream">
      <option value="">Select Stream</option>
      <option value="BCA">BCA</option>
      <option value="CSE">CSE</option>
      <option value="IT">IT</option>
      <option value="ECE">ECE</option>
      <option value="ME">Mechanical</option>
    </select>
    <button class="signin">Sign in as Student</button>
    <button class="backBtn">Back</button>
  </div>
`;

// Teacher form HTML
const teacherForm = `
  <div class="heading">
    <h1>Teacher Login</h1>
  </div>
  <div class="teacher">
    <input type="number" name="teacherID" placeholder="Enter your Teacher ID">
    <input type="password" name="password" placeholder="Enter your Password">
    <select name="stream">
      <option value="">Select Stream</option>
      <option value="BCA">BCA</option>
      <option value="CSE">CSE</option>
      <option value="IT">IT</option>
      <option value="ECE">ECE</option>
      <option value="ME">Mechanical</option>
    </select>
    <button class="signin">Sign in as Teacher</button>
    <button class="backBtn">Back</button>
  </div>
`;

// Main menu HTML
const mainMenu = `
  <div class="main-menu">
    <div class="heading">
      <h1>Welcome</h1>
      <h3>Please select your role</h3>
    </div>
    <div class="but">
      <button class="StudentBut">Student</button>
      <button class="TeacherBut">Teacher</button>
    </div>
  </div>
`;

// Load student form
function loadStudentForm() {
  container.innerHTML = studentForm;
  attachBackListener();
}

// Load teacher form
function loadTeacherForm() {
  container.innerHTML = teacherForm;
  attachBackListener();
}

// Load main menu
function loadMainMenu() {
  container.innerHTML = mainMenu;
  attachMainListeners();
}

// Handle back button
function attachBackListener() {
  document.querySelector(".backBtn").addEventListener("click", loadMainMenu);
}

// Handle student/teacher button click
function attachMainListeners() {
  document.querySelector(".StudentBut").addEventListener("click", loadStudentForm);
  document.querySelector(".TeacherBut").addEventListener("click", loadTeacherForm);
}

attachMainListeners();
