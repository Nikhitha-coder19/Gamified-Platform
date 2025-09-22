document.addEventListener("DOMContentLoaded", () => {

    // Get current user from localStorage
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        window.location.href = "index.html"; // redirect if not logged in
    }

    // Set welcome message
    document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;
    document.getElementById("level").innerText = `Level: ${currentUser.level || 1}`;
    document.getElementById("points").innerText = `Points: ${currentUser.points || 0}`;

    // Sample challenges (can expand)
    let challenges = [
        {id: 1, title: "Plant a tree", points: 10},
        {id: 2, title: "Segregate waste", points: 5},
        {id: 3, title: "Reduce electricity usage", points: 8},
    ];

    let challengesList = document.getElementById("challengesList");

    challenges.forEach(ch => {
        let li = document.createElement("li");
        li.classList.add("challengeItem");

        li.innerHTML = `
            <input type="checkbox" id="chk${ch.id}">
            <label for="chk${ch.id}">${ch.title} (+${ch.points} points)</label>
            <input type="file" id="file${ch.id}">
        `;

        challengesList.appendChild(li);

        // Handle checking
        li.querySelector(`#chk${ch.id}`).addEventListener("change", (e) => {
            let fileInput = li.querySelector(`#file${ch.id}`);
            if (e.target.checked) {
                if (fileInput.files.length === 0) {
                    alert("Upload a photo to complete this challenge!");
                    e.target.checked = false;
                } else {
                    // Add points
                    currentUser.points = (currentUser.points || 0) + ch.points;
                    localStorage.setItem("currentUser", JSON.stringify(currentUser));
                    document.getElementById("points").innerText = `Points: ${currentUser.points}`;
                }
            }
        });
    });

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });
    // Sidebar navigation (open separate pages)
document.querySelectorAll('.menu li').forEach(item => {
    item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        if (page) {
            window.location.href = `${page}.html`;
        }
    });
});
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
let lastLogin = currentUser.lastLogin || today;
let streak = currentUser.streak || 0;

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const yesterdayStr = yesterday.toISOString().split('T')[0];

if (lastLogin === today) {
    // already counted today
} else if (lastLogin === yesterdayStr) {
    streak++;
} else {
    streak = 1; // reset if missed days
}

currentUser.lastLogin = today;
currentUser.streak = streak;
localStorage.setItem("currentUser", JSON.stringify(currentUser));

// display streak
document.getElementById("streak").innerText = `🔥 Streak: ${streak} day${streak>1?'s':''}`;

});
