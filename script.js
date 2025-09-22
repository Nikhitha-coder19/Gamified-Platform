document.addEventListener("DOMContentLoaded", () => {

    const loginPage = document.getElementById("loginPage");
    const signupPage = document.getElementById("signupPage");

    const loginButton = document.getElementById("loginButton");
    const signupButton = document.getElementById("signupButton");
    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");

    // Toggle between login/signup
    signupLink.addEventListener("click", () => {
        loginPage.style.display = "none";
        signupPage.style.display = "block";
    });

    loginLink.addEventListener("click", () => {
        signupPage.style.display = "none";
        loginPage.style.display = "block";
    });

    // Setup user type toggle for login
    const loginToggles = loginPage.querySelectorAll(".user-toggle");
    const loginUserTypeInput = document.getElementById("loginUserType");
    loginToggles.forEach(btn => {
        btn.addEventListener("click", () => {
            loginToggles.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            loginUserTypeInput.value = btn.dataset.type;
        });
    });

    // Setup user type toggle for signup
    const signupToggles = signupPage.querySelectorAll(".user-toggle");
    const signupUserTypeInput = document.getElementById("signupUserType");
    signupToggles.forEach(btn => {
        btn.addEventListener("click", () => {
            signupToggles.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            signupUserTypeInput.value = btn.dataset.type;
        });
    });

    // Signup logic
    signupButton.addEventListener("click", () => {
        const username = document.getElementById("signupUsername").value.trim();
        const password = document.getElementById("signupPassword").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const userType = signupUserTypeInput.value;

        if (!username || !password || !email) {
            alert("Please fill all fields");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];
        if (users.find(u => u.username === username)) {
            alert("Username already exists!");
            return;
        }

        users.push({username, password, email, userType});
        localStorage.setItem("users", JSON.stringify(users));
        alert("Signup successful! Please login.");
        signupPage.style.display = "none";
        loginPage.style.display = "block";
        lessonsCompleted= 0,
        quizzesTaken= 0,
        bestScore= 0,
        badges= []
    });
    //     users.push({
    //     username,
    //     password,
    //     email,
    //     userType,
    //     lessonsCompleted: 0,
    //     quizzesTaken: 0,
    //     bestScore: 0,
    //     badges: []
    // });
    // localStorage.setItem("users", JSON.stringify(users));
    // alert("Signup successful! Please login.");
    // signupPage.style.display = "none";
    // loginPage.style.display = "block";


    // Login logic
    loginButton.addEventListener("click", () => {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const userType = loginUserTypeInput.value;

        let users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(u => u.username === username && u.password === password && u.userType === userType);

        if (!user) {
            alert("Invalid credentials or user type!");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));
        // window.location.href = "home.html";
        if (userType === "student") window.location.href = "home.html";
        else if (userType === "teacher") window.location.href = "facultyHome.html";

    });
});
