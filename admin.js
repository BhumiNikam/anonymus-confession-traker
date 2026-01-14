const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

// Check if already logged in
if (localStorage.getItem("adminLoggedIn") === "true") {
  showAdminPanel();
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const error = document.getElementById("loginError");

  if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
    localStorage.setItem("adminLoggedIn", "true");
    showAdminPanel();
  } else {
    error.textContent = "Invalid username or password";
  }
}

function showAdminPanel() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("adminPanel").style.display = "block";
  loadAdminConfessions();
}

function logout() {
  localStorage.removeItem("adminLoggedIn");
  location.reload();
}

// LOAD CONFESSIONS (ADMIN ONLY)
function loadAdminConfessions() {
  fetch("http://localhost:3000/admin/confessions")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("adminList");
      const noData = document.getElementById("noData");

      list.innerHTML = "";

      if (data.length === 0) {
        noData.style.display = "block";
        return;
      }

      noData.style.display = "none";

      data.forEach(item => {
        const li = document.createElement("li");

        const text = document.createElement("div");
        text.textContent = item.text;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.style.color = "red";
        delBtn.onclick = () => deleteConfession(item.id);

        li.appendChild(text);
        li.appendChild(delBtn);
        list.appendChild(li);
      });
    });
}

function deleteConfession(id) {
  if (!confirm("Delete this confession?")) return;

  fetch(`http://localhost:3000/confess/${id}`, {
    method: "DELETE"
  }).then(() => loadAdminConfessions());
}
