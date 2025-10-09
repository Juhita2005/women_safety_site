// Register user
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  alert(data.message);

  if (res.ok) {
    localStorage.setItem("userId", data.userId);
    window.location.href = "login.html";
  }
}

// Login user
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  alert(data.message);

  if (res.ok) {
    localStorage.setItem("userId", data.userId);
    window.location.href = "emergency.html";
  }
}

// Add a trusted contact
async function addContact() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const userId = localStorage.getItem("userId");

  const res = await fetch("http://localhost:5000/api/contacts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, name, email })
  });

  const data = await res.json();
  alert(data.message);
  loadContacts();
}

// Load contacts list
async function loadContacts() {
  const userId = localStorage.getItem("userId");
  const res = await fetch(`http://localhost:5000/api/contacts/${userId}`);
  const contacts = await res.json();

  const list = document.getElementById("contactList");
  list.innerHTML = "";
  contacts.forEach(c => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${c.name} - ${c.email}`;
    list.appendChild(li);
  });
}

if (window.location.pathname.endsWith("contacts.html")) {
  loadContacts();
}

document.getElementById("uploadForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("profilePic");
  const file = fileInput.files[0];
  if (!file) return alert("Please select a file first.");

  const userId = localStorage.getItem("userId");
  const formData = new FormData();
  formData.append("profilePic", file);

  try {
    const res = await fetch(`http://localhost:5000/api/user/upload/${userId}`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();

    if (data.success) {
      // ✅ Fix preview path to absolute URL
      document.getElementById("profileImg").src = `http://localhost:5000${data.path}`;
      alert("✅ Profile picture updated successfully!");
    } else {
      alert("⚠️ Upload failed.");
    }
  } catch (err) {
    console.error(err);
    alert("Error uploading file. Check backend console for details.");
  }
});


