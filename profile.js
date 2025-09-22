// document.addEventListener("DOMContentLoaded", () => {
//   // Get the currently logged-in user
//   const currentUser = JSON.parse(localStorage.getItem("currentUser"));

//   // If no user is logged in, redirect to login page
//   if (!currentUser) {
//     window.location.href = "index.html";
//     return;
//   }

//   // Extract user data
//   const name = currentUser.username || "Student Name";
//   const email = currentUser.email || "student@email.com";
//   const lessonsCompleted = currentUser.lessonsCompleted || 0;
//   const quizzesTaken = currentUser.quizzesTaken || 0;
//   const bestScore = currentUser.bestScore || 0;
//   const badges = currentUser.badges || [];

//   // Set content
//   document.getElementById("profileName").textContent = name;
//   document.getElementById("profileEmail").textContent = email;
//   document.getElementById("lessonsCompleted").textContent = lessonsCompleted;
//   document.getElementById("quizzesTaken").textContent = quizzesTaken;
//   document.getElementById("bestScore").textContent = bestScore;

//   // Badges
//   const badgeContainer = document.getElementById("badgesContainer");
//   badgeContainer.innerHTML = "";
//   if (badges.length > 0) {
//     badges.forEach(b => {
//       const badgeEl = document.createElement("div");
//       badgeEl.className = "badge";
//       badgeEl.textContent = b;
//       badgeContainer.appendChild(badgeEl);
//     });
//   } else {
//     badgeContainer.innerHTML = "<p>No badges yet.</p>";
//   }

//   // Edit Profile
//   document.getElementById("editProfileBtn").addEventListener("click", () => {
//     const newName = prompt("Enter your name:", name);
//     const newEmail = prompt("Enter your email:", email);

//     if (newName) currentUser.name = newName;
//     if (newEmail) currentUser.email = newEmail;

//     // Update localStorage
//     localStorage.setItem("currentUser", JSON.stringify(currentUser));

//     // Update UI
//     document.getElementById("profileName").textContent = currentUser.name;
//     document.getElementById("profileEmail").textContent = currentUser.email;
//   });

//   // Sidebar navigation
//   document.querySelectorAll(".menu li").forEach(li => {
//     li.addEventListener("click", () => {
//       const page = li.getAttribute("data-page");
//       if (page) {
//         window.location.href = `${page}.html`;
//       }
//     });
//   });

//   // Logout
//   document.getElementById("logoutBtn").addEventListener("click", () => {
//     localStorage.removeItem("currentUser"); // optional: log out
//     window.location.href = "index.html";
//   });
// });
document.addEventListener("DOMContentLoaded", () => {
  // Get currently logged-in user
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }

  function updateProfileUI() {
    document.getElementById("profileName").textContent = currentUser.username;
    document.getElementById("profileEmail").textContent = currentUser.email;
    document.getElementById("lessonsCompleted").textContent = currentUser.lessonsCompleted || 0;
    document.getElementById("quizzesTaken").textContent = currentUser.quizzesTaken || 0;
    document.getElementById("bestScore").textContent = currentUser.bestScore || 0;

    const badgeContainer = document.getElementById("badgesContainer");
    badgeContainer.innerHTML = "";
    if ((currentUser.badges || []).length > 0) {
      currentUser.badges.forEach(b => {
        const badgeEl = document.createElement("div");
        badgeEl.className = "badge";
        badgeEl.textContent = b;
        badgeContainer.appendChild(badgeEl);
      });
    } else {
      badgeContainer.innerHTML = "<p>No badges yet.</p>";
    }
  }

  updateProfileUI();

  // Edit Profile
  document.getElementById("editProfileBtn").addEventListener("click", () => {
    const newName = prompt("Enter your username:", currentUser.username);
    const newEmail = prompt("Enter your email:", currentUser.email);

    if (newName) currentUser.username = newName;
    if (newEmail) currentUser.email = newEmail;

    // Update users array
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex(u => u.username === currentUser.username);
    if (index !== -1) {
      users[index] = currentUser;
      localStorage.setItem("users", JSON.stringify(users));
    }

    // Update currentUser
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // Refresh UI
    updateProfileUI();
  });

  // Sidebar navigation
  document.querySelectorAll(".menu li").forEach(li => {
    li.addEventListener("click", () => {
      const page = li.getAttribute("data-page");
      if (page) window.location.href = `${page}.html`;
    });
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
});
