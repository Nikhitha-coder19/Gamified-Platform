document.addEventListener("DOMContentLoaded", () => {
    // Check if user is logged in
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
        window.location.href = "index.html";
    }
    document.getElementById("welcomeMsg").innerText = `Welcome, ${currentUser.username}`;

    // Expand / Collapse modules
    document.querySelectorAll('.moduleBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            let sub = btn.nextElementSibling;
            sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
        });
    });

    // Quiz Data (placeholder, replace with real questions)
    const quizData = {
        m1t1: [
            { q: "The term ‘environment’ includes:", options: ["Only living organisms", "Only non-living things", "Both living and non-living things and their interactions", "Only humans and their activities"], ans: 2 },
            { q: "Which of the following is a biotic component of the environment?", options: ["Soil", "Water", "Plants", "Sunlight"], ans: 2 },
            { q: "Which of the following is an abiotic component of an ecosystem?", options: ["Temperature", "Animals", "Bacteria", "Trees"], ans: 0 },
            { q: "Ecosystem can be defined as:", options: ["All species in a forest", "Interaction of living organisms with their physical environment", "Interaction of living organisms with each other", "Only plants and animals in an area"], ans: 1 },
            { q: "Which ecosystem type is dominated by water?", options: ["Desert", "Grassland", "Forest", "Aquatic"], ans: 3 }
        ],
        m1t2: [ // Module 1 - Topic 2
        { q: " Which human activity is a major cause of deforestation?", options: ["Agriculture expansion", "Wildlife protection", "Soil conservation", "Rainwater harvesting"], ans: 0 },
        { q: "Industrialization mainly impacts the environment by", options: ["Reducing soil erosion", "Increasing air and water pollution", "Increasing biodiversity", "Enhancing oxygen levels"], ans: 1 },
        { q: "Excessive use of chemical fertilizers in agriculture leads to:", options: ["Soil enrichment only", "Water pollution through runoff", "Increased forest cover", "Air purification"], ans: 2 },
        { q: " Mining activities mostly affect:", options: ["Atmosphere only", "Soil, water, and landscape", "Biodiversity only", "Human health only"], ans: 1 },
        { q: "Which of the following is an impact of urbanization on the environment?", options: ["Increased green cover", "Habitat loss for animals", "Reduced pollution", ") Increased biodiversity"], ans: 1 }
        ],
        m2t1: [ // Module 2 - Topic 1
        { q: " Air pollution can be defined as:", options: ["The addition of useful gases to the atmosphere", "The presence of harmful substances in the atmosphere", "The depletion of soil nutrients", "Only smoke from factories"], ans: 1 },
        { q: " Automobile pollution is caused mainly by:", options: ["Vehicle emissions", "Tree planting", "Rainwater harvesting", "Soil erosion"], ans: 0 },
        { q: "Which of the following is a primary air pollutant?", options: [") Carbon monoxide (CO)", "Ozone (O₃)", "Nitric acid (HNO₃)", "Sulfuric acid (H₂SO₄)"], ans: 0 },
        { q: "Which of the following is a secondary air pollutant?", options: ["Sulfur dioxide (SO₂)", ") Nitrogen dioxide (NO₂)", "Ozone (O₃)", "Carbon monoxide (CO)"], ans: 2 },
        { q: "Major gases emitted by automobiles include:", options: ["Oxygen and nitrogen", "Carbon monoxide, hydrocarbons, and nitrogen oxides", "Helium and argon", "Hydrogen only"], ans: 2 }
        ],
        m2t2: [ // Module 2 - Topic 2
        { q: "Global warming is mainly caused by:", options: ["Depletion of soil nutrients", "Increase in greenhouse gases in the atmosphere", "Water pollution", "Deforestation only"], ans: 1 },
        { q: "Which of the following is a greenhouse gas responsible for global warming?", options: ["Oxygen (O₂)", "Carbon dioxide (CO₂)", "Nitrogen (N₂)", ") Argon (Ar)"], ans: 1 },
        { q: "Melting of polar ice caps due to global warming leads to:", options: ["Decrease in sea levels", "Increase in sea levels", "Formation of deserts", "Soil enrichment"], ans: 1 },
        { q: "Which of the following is a major effect of global warming on ecosystems?", options: ["Habitat loss and species extinction", "Soil enrichment", "Increased oxygen in water", "Formation of mountains"], ans: 0 },
        { q: "Global warming contributes to extreme weather events such as:", options: ["Earthquakes", "Hurricanes, droughts, and floods", "Volcano eruptions", "Soil erosion only"], ans: 1 }
        ],
        m3t1: [ // Module 3 - Topic 1
        { q: "Solid waste can be defined as:", options: ["Any unwanted or discarded material in solid form", "Only liquid waste from industries", "Only food waste", "Only plastic waste"], ans: 0 },
        { q: "Which of the following is a source of municipal solid waste?", options: ["Hospitals", "Households", "Markets and streets", "All of the above"], ans: 3 },
        { q: "Which of the following is an example of biodegradable waste?", options: ["Plastic bottles", "Vegetable peels", "Glass", "Metal cans"], ans: 1 },
        { q: "Non-biodegradable waste includes:", options: ["Food scraps", "Paper", "Plastic and metals", "Leaves"],ans: 2 },
        { q: "Which of the following is a method of solid waste disposal?", options: ["All of the above", "Landfills", "Incineration", "Recycling"], ans: 0 }
        ],
        m3t2: [ // Module 3 - Topic 2
        { q: "E-waste refers to:", options: ["Household organic waste", "Industrial chemical waste", "Electronic devices that are discarded after use", "Construction debris"], ans: 2 },
        { q: "Which of the following is a major component of e-waste?", options: ["Paper and cardboard", "Plastics and metals", "Organic matter", "Soil and sand"], ans: 1 },
        { q: "Which of the following is hazardous in e-waste?", options: ["Food scraps", "Plastic bottles", "Glass jars", "Lead, mercury, and cadmium"], ans: 3 },
        { q: "Improper disposal of e-waste can cause:", options: ["All of the above", "Soil and water pollution", "Air pollution", "Health hazards to humans"], ans: 0 },
        { q: "Recycling of e-waste primarily helps in:", options: ["Increasing pollution", "Generating chemical waste", "Reducing natural resource depletion", "Deforestation"], ans: 2 }
        ]
    };

    const quizBox = document.getElementById("quizBox");
    const nextBtn = document.getElementById("nextBtn");
    let currentTopic = null;
    let currentQ = 0;
    let score = 0;

    // Start quiz when submodule clicked
    document.querySelectorAll('.subModuleBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentTopic = btn.getAttribute('data-topic');
            currentQ = 0;
            score = 0;
            document.getElementById("quizTitle").innerText = btn.innerText + " - Quiz";
            loadQuestion();
        });
    });

    function loadQuestion() {
        let data = quizData[currentTopic][currentQ];
        quizBox.innerHTML = `
            <div class="question"><b>Q${currentQ + 1}:</b> ${data.q}</div>
            <div class="options">
                ${data.options.map((opt, i) => `
                    <label class="option">
                        <input type="radio" name="quizOption" value="${i}">
                        <span>${opt}</span>
                    </label>
                `).join('')}
            </div>
        `;
        nextBtn.style.display = "none";

        document.querySelectorAll("input[name='quizOption']").forEach(radio => {
            radio.addEventListener("change", () => {
                let selected = parseInt(radio.value);
                if (selected === data.ans) {
                    radio.parentElement.classList.add("correct");
                    score++;
                } else {
                    radio.parentElement.classList.add("wrong");
                }
                // disable all options
                document.querySelectorAll("input[name='quizOption']").forEach(r => r.disabled = true);
                nextBtn.style.display = "block";
            });
        });
    }

    nextBtn.addEventListener("click", () => {
        currentQ++;
        if (currentQ < quizData[currentTopic].length) {
            loadQuestion();
        } else {
            finishQuiz(score);
            quizBox.innerHTML = `<h3>Quiz Finished!</h3><p>Your score: ${score}/${quizData[currentTopic].length}</p>`;
            nextBtn.style.display = "none";
        }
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
    // function finishQuiz(score) {
    // // Save score (for demo, player name = "You")
    // let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    // leaderboard.push({ name: "You", score: score });
    // // Sort by score (highest first)
    // leaderboard.sort((a, b) => b.score - a.score);
    // localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

    // alert("Quiz finished! Your score: " + score);
    // }
    function finishQuiz(score) {

    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({ name: "You", score: score });

    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));



    // Update quizzesTaken and bestScore in currentUser in localStorage

    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

    currentUser.quizzesTaken = (currentUser.quizzesTaken || 0) + 1;

    if (!currentUser.bestScore || score > currentUser.bestScore) {

        currentUser.bestScore = score;

    }

    localStorage.setItem("currentUser", JSON.stringify(currentUser));



    alert("Quiz finished! Your score: " + score);
    const animationDiv = document.getElementById("quizAnimation");
animationDiv.innerHTML = ""; // Clear previous animation

const totalQuestions = quizData[currentTopic].length;

if (score === totalQuestions) {
    // Full marks - show celebration animation
    animationDiv.innerHTML = `
        <img src="images/full_marks.gif" alt="Perfect Score!" width="200">
        <p style="color:green; font-weight:bold;">🎉 Perfect Score! Amazing! 🎉</p>
    `;
} else if (score >= totalQuestions / 2) {
    // Partial marks - show encouragement animation
    animationDiv.innerHTML = `
        <img src="images/partial_score.gif" alt="Good Job" width="200">
        <p style="color:orange; font-weight:bold;">👍 Good effort! Keep practicing!</p>
    `;
} else {
    // Low score - show try again animation
    animationDiv.innerHTML = `
        <img src="images/try_again.gif" alt="Try Again" width="200">
        <p style="color:red; font-weight:bold;">😓 Don't give up! Try again!</p>
    `;
}


}

});
