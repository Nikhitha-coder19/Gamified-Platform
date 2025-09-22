// document.addEventListener("DOMContentLoaded", () => {

//     // Check if user is logged in
//     let currentUser = JSON.parse(localStorage.getItem("currentUser"));
//     if (!currentUser) {
//         window.location.href = "index.html";
//     }
//     document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;

//     // Expand / Collapse modules
//     document.querySelectorAll('.moduleBtn').forEach(btn => {
//         btn.addEventListener('click', () => {
//             let sub = btn.nextElementSibling;
//             sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
//         });
//     });

//     // Play video when submodule clicked (using iframe)
//     const lessonVideo = document.getElementById('lessonVideo');

//     document.querySelectorAll('.subModuleBtn').forEach(btn => {
//         btn.addEventListener('click', () => {
//             const videoURL = btn.getAttribute('data-video'); // This should be just the FILE_ID
//             lessonVideo.src = `https://drive.google.com/file/d/${videoURL}/preview`;
//         });
//     });

//     // Logout button
//     document.getElementById("logoutBtn").addEventListener("click", () => {
//         localStorage.removeItem("currentUser");
//         window.location.href = "index.html";
//     });

//     document.querySelectorAll('.menu li').forEach(item => {
//     item.addEventListener('click', () => {
//         const page = item.getAttribute('data-page');
//         if (page) {
//             window.location.href = `${page}.html`;
//         }
//     });
// });

// });
document.addEventListener("DOMContentLoaded", () => {

    // Check if user is logged in
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }
    document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;

    // Expand / Collapse modules
    document.querySelectorAll('.moduleBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            let sub = btn.nextElementSibling;
            sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Play video when submodule clicked (using iframe)
    const lessonVideo = document.getElementById('lessonVideo');

    document.querySelectorAll('.subModuleBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            const videoURL = btn.getAttribute('data-video'); // FILE_ID
            lessonVideo.src = `https://drive.google.com/file/d/${videoURL}/preview`;

            // Mark lesson as completed
            currentUser.lessonsCompleted = (currentUser.lessonsCompleted || 0) + 1;
            localStorage.setItem("currentUser", JSON.stringify(currentUser));

            // Optional: alert or toast
            // alert("Lesson marked as completed!");
        });
    });

    // Logout button
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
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

});
