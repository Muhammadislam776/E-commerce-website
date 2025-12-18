
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginToggle = document.getElementById('login-toggle');
const registerToggle = document.getElementById('register-toggle');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const formsContainer = document.getElementById('forms-container');
const dashboard = document.getElementById('dashboard');
const userNameDisplay = document.getElementById('user-name');
const userEmailDisplay = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');
const guestBtn = document.getElementById('guest-btn');


function showMessage(form, message, type = "error") {
  let oldMsg = form.querySelector(".form-message");
  if (oldMsg) oldMsg.remove();


  const msg = document.createElement("p");
  msg.className = `form-message ${type}`;
  msg.textContent = message;

  form.appendChild(msg);
  setTimeout(() => msg.remove(), 4000); 
}

function toggleForms(showLoginForm = true) {
  if (showLoginForm) {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    loginToggle.classList.add("active");
    registerToggle.classList.remove("active");
  } else {
    registerForm.style.display = "block";
    loginForm.style.display = "none";
    registerToggle.classList.add("active");
    loginToggle.classList.remove("active");
  }
}

loginToggle.addEventListener("click", () => toggleForms(true));
registerToggle.addEventListener("click", () => toggleForms(false));
showRegister.addEventListener("click", () => toggleForms(false));
showLogin.addEventListener("click", () => toggleForms(true));

function showDashboard(user) {
  formsContainer.style.display = "none";
  dashboard.style.display = "block";
  userNameDisplay.textContent = user.name;
  userEmailDisplay.textContent = user.email;
}


const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
if (loggedInUser) {
  showDashboard(loggedInUser);
}


registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim().toLowerCase();
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById("register-confirm-password").value;

  if (password !== confirmPassword) {
    showMessage(registerForm, "❌ Passwords do not match!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find((u) => u.email === email)) {
    showMessage(registerForm, "❌ Email already registered!");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("loggedInUser", JSON.stringify(newUser));

  showMessage(registerForm, "✅ Registration successful! Logging you in...", "success");
  setTimeout(() => showDashboard(newUser), 1000);
});


loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    showMessage(loginForm, "✅ Login successful!", "success");
    setTimeout(() => showDashboard(user), 1000);
  } else {
    showMessage(loginForm, "❌ Invalid email or password.");
  }
});

guestBtn.addEventListener("click", () => {
  const guestUser = {
    name: "Guest User",
    email: "guest@" + Date.now() + ".com",
  };

  localStorage.setItem("loggedInUser", JSON.stringify(guestUser));
  showDashboard(guestUser);
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  dashboard.style.display = "none";
  formsContainer.style.display = "block";
  toggleForms(true);
});
