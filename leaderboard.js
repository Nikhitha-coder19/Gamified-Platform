document.addEventListener("DOMContentLoaded", () => {
  // Check login
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "index.html";
  }
  document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;

  // Example leaderboard data
  let leaderboardData = [
    { username: "Alice", score: 28 },
    { username: "Bob", score: 25 },
    { username: "Charlie", score: 23 },
    { username: "David", score: 20 },
    { username: currentUser.username, score: 15 } // current user example
  ];

  // Sort by score (descending)
  leaderboardData.sort((a, b) => b.score - a.score);

  // Insert rows
  const tbody = document.querySelector("#leaderboardTable tbody");
  leaderboardData.forEach((player, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${player.username}</td>
      <td>${player.score}</td>
    `;
    tbody.appendChild(row);
  });

  // Sidebar navigation
  document.querySelectorAll('.menu li').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.getAttribute('data-page');
      if (page) {
        window.location.href = `${page}.html`;
      }
    });
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
  document.addEventListener("DOMContentLoaded", () => {
    const leaderboardTable = document.querySelector("#leaderboardTable tbody");
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboardTable.innerHTML = "";
    leaderboard.forEach((player, index) => {
        leaderboardTable.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${player.name}</td>
                <td>${player.score}</td>
            </tr>
        `;
    });
    });

});
