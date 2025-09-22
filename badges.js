// // document.addEventListener("DOMContentLoaded", () => {
// //     const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// //     // Redirect if no user is logged in
// //     if (!currentUser) {
// //         window.location.href = "index.html";
// //         return;
// //     }

// //     const badges = currentUser.badges || [];
// //     const badgeContainer = document.getElementById("badgesContainer");
// //     badgeContainer.innerHTML = "";

// //     if (badges.length > 0) {
// //         badges.forEach(b => {
// //             const badgeEl = document.createElement("div");
// //             badgeEl.className = "badge";
// //             badgeEl.textContent = b;
// //             badgeContainer.appendChild(badgeEl);
// //         });
// //     } else {
// //         badgeContainer.innerHTML = "<p>No badges earned yet.</p>";
// //     }

// //     // Sidebar navigation
// //     document.querySelectorAll(".menu li").forEach(li => {
// //         li.addEventListener("click", () => {
// //             const page = li.getAttribute("data-page");
// //             if (page) window.location.href = `${page}.html`;
// //         });
// //     });

// //     // Logout
// //     document.getElementById("logoutBtn").addEventListener("click", () => {
// //         localStorage.removeItem("currentUser");
// //         window.location.href = "index.html";
// //     });
// // });
// document.addEventListener("DOMContentLoaded", () => {
//     const currentUser = JSON.parse(localStorage.getItem("currentUser"));

//     // Redirect if no user is logged in
//     if (!currentUser) {
//         window.location.href = "index.html";
//         return;
//     }

//     // Demo badges: 5 badges in total
//     const allBadges = [
//         { name: "Quiz Master", earned: true },
//         { name: "Eco Hero", earned: true },
//         { name: "Recycling Champ", earned: false },
//         { name: "Green Thumb", earned: false },
//         { name: "Sustainnovator", earned: true }
//     ];

//     // Save earned badges to currentUser for demo
//     currentUser.badges = allBadges.filter(b => b.earned).map(b => b.name);
//     localStorage.setItem("currentUser", JSON.stringify(currentUser));

//     const badgeContainer = document.getElementById("badgesContainer");
//     badgeContainer.innerHTML = "";

//     allBadges.forEach(b => {
//         const badgeEl = document.createElement("div");
//         badgeEl.className = "badge";
//         badgeEl.textContent = b.name;

//         if (!b.earned) {
//             badgeEl.style.opacity = "0.4"; // indicate locked badge
//             badgeEl.style.border = "1px dashed #fff";
//         } else {
//             // Add animation effect for earned badges
//             badgeEl.style.animation = "bounce 1s ease";
//         }

//         badgeContainer.appendChild(badgeEl);
//     });

//     // Sidebar navigation
//     document.querySelectorAll(".menu li").forEach(li => {
//         li.addEventListener("click", () => {
//             const page = li.getAttribute("data-page");
//             if (page) window.location.href = `${page}.html`;
//         });
//     });

//     // Logout
//     document.getElementById("logoutBtn").addEventListener("click", () => {
//         localStorage.removeItem("currentUser");
//         window.location.href = "index.html";
//     });
// });

document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }

    // Demo badges: 5 badges in total
    const allBadges = [
        { name: "Quiz Master", earned: true },
        { name: "Eco Hero", earned: true },
        { name: "Lesson 1 Completion", earned: true },
        { name: "Streak Keeper", earned: true },
        { name: "Sustainnovator", earned: true }
    ];

    // Save earned badges to currentUser for demo
    currentUser.badges = allBadges.filter(b => b.earned).map(b => b.name);
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    const badgeContainer = document.getElementById("badgesContainer");
    badgeContainer.innerHTML = "";

    allBadges.forEach(b => {
        const wrapper = document.createElement("div");
        wrapper.className = "badgeWrapper";

        const img = document.createElement("img");
        img.className = "badge";
        img.alt = b.name;

        // Convert badge name to file name
        img.src = `images/badges/${b.name.toLowerCase().replace(/ /g, "-")}.png`;

        if (!b.earned) {
            img.style.opacity = "0.4"; // locked badge
            img.style.border = "1px dashed #198754";
        } else {
            img.style.animation = "bounce 1s ease";
        }

        const label = document.createElement("p");
        label.textContent = b.name;

        wrapper.appendChild(img);
        wrapper.appendChild(label);
        badgeContainer.appendChild(wrapper);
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
