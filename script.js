const textarea = document.getElementById("confession");
const counter = document.getElementById("charCount");
const MAX_CHARS = 300;

// Character counter
textarea.addEventListener("input", () => {
  const length = textarea.value.length;
  counter.textContent = `${length} / ${MAX_CHARS} characters`;
  counter.style.color = length > MAX_CHARS ? "red" : "#888";
});

// Send confession
function sendConfession() {
  const text = textarea.value;

  if (text.trim() === "") {
    alert("Please write something");
    return;
  }

  if (text.length > MAX_CHARS) {
    alert("Max 300 characters allowed");
    return;
  }

  fetch("http://localhost:3000/confess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  }).then(() => {
    textarea.value = "";
    counter.textContent = "0 / 300 characters";
    loadConfessions();
  });
}

// Load confessions
function loadConfessions() {
  fetch("http://localhost:3000/confessions")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("confessionList");
      const empty = document.getElementById("emptyState");

      list.innerHTML = "";

      if (data.length === 0) {
        empty.style.display = "block";
        return;
      }

      empty.style.display = "none";

      data.forEach(item => {
        const li = document.createElement("li");

        const text = document.createElement("div");
        text.textContent = item.text;

        const time = document.createElement("small");
        time.textContent = new Date(item.time).toLocaleString();
        time.style.color = "#777";

        const reactions = document.createElement("div");
        reactions.style.marginTop = "6px";
        reactions.innerHTML = `
          <span onclick="react(${item.id}, 'heart')">❤️ ${item.reactions?.heart || 0}</span>
          <span onclick="react(${item.id}, 'sad')"> 🥺 ${item.reactions?.sad || 0}</span>
          <span onclick="react(${item.id}, 'like')"> 👍 ${item.reactions?.like || 0}</span>
        `;

        li.appendChild(text);
        li.appendChild(time);
        li.appendChild(reactions);
        list.appendChild(li);
      });
    });
}

// Emoji reaction
function react(id, type) {
  fetch(`http://localhost:3000/react/${id}/${type}`, {
    method: "POST"
  }).then(() => loadConfessions());
}

// Dark mode toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.onclick = () => {
    document.body.classList.toggle("dark");
  };
}

// Load on start
//loadConfessions();
