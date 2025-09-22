document.addEventListener("DOMContentLoaded", () => {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        window.location.href = "index.html";
    }

    document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;

    // Sidebar navigation
    document.querySelectorAll('.menu li').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            if (page) {
                loadFacultyPage(page);
            }
        });
    });

    // Logout button
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });

    // Function to dynamically load content
    function loadFacultyPage(page) {
        const content = document.getElementById("facultyContent");
        content.innerHTML = "";

        if (page === "addLessons") {
            content.innerHTML = `
                <h3>Add New Lesson</h3>
                <input type="text" id="lessonTitle" placeholder="Lesson Title"><br><br>
                <input type="text" id="lessonDesc" placeholder="Lesson Description"><br><br>
                <input type="text" id="lessonVideo" placeholder="Video File ID"><br><br>
                <button id="saveLessonBtn">Save Lesson</button>
                <div id="lessonsList" style="margin-top:20px;"></div>
            `;
            displayLessons();
            document.getElementById("saveLessonBtn").addEventListener("click", saveLesson);

        } else if (page === "addQuizzes") {
            content.innerHTML = `
                <h3>Add New Quiz</h3>
                <input type="text" id="quizTitle" placeholder="Quiz Title"><br><br>
                <textarea id="quizQuestions" placeholder="Enter questions in JSON format"></textarea><br><br>
                <button id="saveQuizBtn">Save Quiz</button>
                <div id="quizzesList" style="margin-top:20px;"></div>
            `;
            displayQuizzes();
            document.getElementById("saveQuizBtn").addEventListener("click", saveQuiz);

        } else if (page === "leaderboard") {
            content.innerHTML = `<h3>Student Progress</h3><div id="leaderboardTable"></div>`;
            displayLeaderboard();

        } else if (page === "profile") {
            content.innerHTML = `
                <h3>Profile</h3>
                <p>Username: <input type="text" id="profileName" value="${currentUser.username}"></p>
                <p>Email: <input type="email" id="profileEmail" value="${currentUser.email || ''}"></p>
                <button id="updateProfileBtn">Update Profile</button>
            `;
            document.getElementById("updateProfileBtn").addEventListener("click", () => {
                currentUser.username = document.getElementById("profileName").value;
                currentUser.email = document.getElementById("profileEmail").value;
                localStorage.setItem("currentUser", JSON.stringify(currentUser));
                alert("Profile updated!");
                document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;
            });
        }
    }

    // --- Lessons Management ---
    function saveLesson() {
        let title = document.getElementById("lessonTitle").value;
        let desc = document.getElementById("lessonDesc").value;
        let video = document.getElementById("lessonVideo").value;
        if (!title || !desc || !video) return alert("All fields required!");

        let lessons = JSON.parse(localStorage.getItem("lessons")) || [];
        lessons.push({ title, desc, video });
        localStorage.setItem("lessons", JSON.stringify(lessons));
        alert("Lesson added!");
        displayLessons();
    }

    function displayLessons() {
        let lessons = JSON.parse(localStorage.getItem("lessons")) || [];
        const listDiv = document.getElementById("lessonsList");
        listDiv.innerHTML = "<h4>All Lessons:</h4>";
        lessons.forEach((l, i) => {
            listDiv.innerHTML += `<p>${i+1}. ${l.title} - ${l.desc} (Video ID: ${l.video})</p>`;
        });
    }

    // --- Quizzes Management ---
    function saveQuiz() {
        try {
            let title = document.getElementById("quizTitle").value;
            let questions = JSON.parse(document.getElementById("quizQuestions").value);
            if (!title || !questions) return alert("All fields required!");

            let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
            quizzes.push({ title, questions });
            localStorage.setItem("quizzes", JSON.stringify(quizzes));
            alert("Quiz added!");
            displayQuizzes();
        } catch {
            alert("Invalid JSON format for questions!");
        }
    }

    function displayQuizzes() {
        let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
        const listDiv = document.getElementById("quizzesList");
        listDiv.innerHTML = "<h4>All Quizzes:</h4>";
        quizzes.forEach((q, i) => {
            listDiv.innerHTML += `<p>${i+1}. ${q.title} - ${q.questions.length} questions</p>`;
        });
    }

    // --- Leaderboard / Student Progress ---
    function displayLeaderboard() {
        let students = JSON.parse(localStorage.getItem("students")) || [];
        let table = "<table><tr><th>Username</th><th>Points</th><th>Level</th><th>Streak</th></tr>";
        students.forEach(s => {
            table += `<tr>
                <td>${s.username}</td>
                <td>${s.points || 0}</td>
                <td>${s.level || 1}</td>
                <td>${s.streak || 0}</td>
            </tr>`;
        });
        table += "</table>";
        document.getElementById("leaderboardTable").innerHTML = table;
    }

});
