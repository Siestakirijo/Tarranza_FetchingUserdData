const usersContainer = document.getElementById("users");

async function fetchUsers() {
  try {
    const response = await fetch("users.json");

    if (!response.ok) {
      throw new Error("Failed to load JSON file");
    }

    const users = await response.json();

    users.forEach(user => {
      const div = document.createElement("div");

      div.innerHTML = `
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <hr>
      `;

      usersContainer.appendChild(div);
    });

  } catch (error) {
    console.error("Error:", error);
    usersContainer.textContent = "Error loading users.";
  }
}

fetchUsers();