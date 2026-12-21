const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language runs in the browser?",
        answers: ["Python", "JavaScript", "C++", "Java"],
        correct: 1
    },
    {
        question: "What does CSS control?",
        answers: ["Logic", "Data", "Styling", "Server"],
        correct: 2
    },
    {
        question: "Which tag creates a link?",
        answers: ["<link>", "<a>", "<href>", "<nav>"],
        correct: 1
    },
    {
        question: "What is 2+2*3?",
        answers: ["12", "8", "6", "10"],
        correct: 1
    }
];

let current = 0;
let score = 0; // New: Track the score
let hasAnswered = false; // New: Prevent clicking multiple times

// Grab elements
const questionText = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const progressEl =  document.getElementById("progress");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");

// Render the current question
function renderQuestion() {
    hasAnswered = false;
    nextBtn.disabled = true;

    const q = questions[current];

    progressEl.textContent = `Question ${current + 1} / ${questions.length}`;
    questionText.textContent = q.question;

    answersEl.innerHTML = "";
    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;

        // New: Add a click event to each button
        btn.addEventListener("click", () => handleAnswer(index, btn, q.correct));

        answersEl.appendChild(btn);
    });
}

// New: Function to handle the click
function handleAnswer(selectedIndex, clickedBtn, correctIndex) {
    if (hasAnswered) return;
    hasAnswered = true;

    const allButtons = answersEl.querySelectorAll("button");

    if (selectedIndex === correctIndex) {
        // They got it right
        clickedBtn.style.backgroundColor = "#22c55e";
        clickedBtn.style.color = "#fff";
        score++;
        scoreEl.textContent = `Score: ${score}`;
    } else {
        // They got it wrong
        clickedBtn.style.backgroundColor = "#ef4444";
        clickedBtn.style.color = "#fff";

        // Highlight the correct answer in green so they learn
        allButtons[correctIndex].style.backgroundColor = "#22c55e";
        allButtons[correctIndex].style.color = "#fff";
    }

    nextBtn.disabled = false; // Enable the next button
}

renderQuestion();

// What happens when the Next button is clicked
nextBtn.addEventListener("click", () => {
    current++; // Move to the next question index

    if (current < questions.length) {
        // If there are still questions left, render the next one
        renderQuestion();
    } else {
        // If we've run out of questions, show the end screen
        showResults();
    }
});

// New: Function to show the final score
function showResults() {
    questionText.textContent = `Quiz Complete! 🎉`;

    // Hide the answers
    answersEl.innerHTML = "";

    // Show final score
    progressEl.textContent = `Finished`;
    answersEl.innerHTML = `<p style="text-align: center; font-size: 1.2rem; margin-top: 1rem;">
    You scored <strong>${score}</strong> out of ${questions.length}!
    </p>`;

    // Change Next button to Restart button
    nextBtn.textContent = "Restart Quiz";
    nextBtn.disabled = false;

    // Make the Restart button reload the page (simplest way to restart for now)
    nextBtn.onclick = () => {
        location.reload();
    };
}