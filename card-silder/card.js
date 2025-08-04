// Fetch API Data and Render Cards

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    const container = document.getElementById("card-container");
    users.forEach((user) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
      `;
      container.appendChild(card);
    });
  })
  .catch((error) => console.error("Error fetching users:", error));
