const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Transfer Markup Level"],
        correct: 1
    },
    {
        question: "Which language runs in the browser?",
        options: ["Python", "C++", "JavaScript"],
        correct: 2
    },
    {
        question: "What does CSS control?",
        options: ["Content", "Styling", "Database"],
        correct: 1
    }
];

let currentIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("next-btn");
const error = document.getElementById("error");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score-text");

function loadQuestion() {
    const data = questions[currentIndex];
    questionText.textContent = data.question;
    optionsBox.innerHTML = "";
    error.textContent = "";

    data.options.forEach((option, index) => {
        optionsBox.innerHTML += `
            <label class="option">
                <input type="radio" name="answer" value="${index}">
                ${option}
            </label>
        `;
    });
}

function validateAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        error.textContent = "Please select an answer!";
        return false;
    }

    if (parseInt(selected.value) === questions[currentIndex].correct) {
        score++;
    }

    return true;
}

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreText.textContent = `${score} out of ${questions.length}`;
}

nextBtn.addEventListener("click", () => {
    if (!validateAnswer()) return;

    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Load the first question
loadQuestion();
