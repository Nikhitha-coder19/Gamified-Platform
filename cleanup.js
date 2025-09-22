document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "index.html";
    }

    document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;
    document.getElementById("level").innerText = `Level: ${currentUser.level || 1}`;
    document.getElementById("points").innerText = `Points: ${currentUser.points || 0}`;

    const photoInput = document.getElementById("cleanupPhoto");
    const descInput = document.getElementById("cleanupDesc");
    const submitBtn = document.getElementById("submitCleanup");
    const msg = document.getElementById("cleanupMsg");

    submitBtn.addEventListener("click", () => {
        if (!photoInput.files.length) {
            alert("Please upload a photo of the area!");
            return;
        }

        const desc = descInput.value.trim();
        if (!desc) {
            alert("Please add a location or description!");
            return;
        }

        // For frontend demo, we just store submission locally
        const submission = {
            photoName: photoInput.files[0].name,
            description: desc,
            date: new Date().toLocaleString()
        };

        // Save in localStorage under currentUser.cleanups
        currentUser.cleanups = currentUser.cleanups || [];
        currentUser.cleanups.push(submission);

        // Add points for cleanup
        currentUser.points = (currentUser.points || 0) + 10;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        document.getElementById("points").innerText = `Points: ${currentUser.points}`;
        msg.innerText = "Thank you for reporting! Good job!";
        
        // Clear inputs
        photoInput.value = "";
        descInput.value = "";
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
});
