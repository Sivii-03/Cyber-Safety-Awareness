
const questions = [
    {
        question: "1. What should you do with a suspicious link?",
        answers: ["Click it", "Ignore and report it", "Share it"],
        correct: 1
    },
    {
        question: "2. Should you share your OTP?",
        answers: ["Yes", "No", "Sometimes"],
        correct: 1
    },
    {
        question: "3. Which is a strong password?",
        answers: ["123456", "password", "Siva@2026#Safe"],
        correct: 2
    },
    {
        question: "4. What does HTTPS indicate?",
        answers: ["Secure connection", "Free internet", "Fast website"],
        correct: 0
    },
    {
        question: "5. What should you do with unknown emails?",
        answers: ["Open every link", "Reply immediately", "Verify before responding"],
        correct: 2
    }
];

let currentQuestion = 0;
let totalScore = 0;

function loadQuestion() {
    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;
let progress = ((currentQuestion + 1) / questions.length) * 100;

document.getElementById("progressBar").style.width = progress + "%";

document.getElementById("progressText").innerText =
    "Question " + (currentQuestion + 1) + " of " + questions.length;
    let answersHTML = "";

    q.answers.forEach((answer, index) => {
        answersHTML += `<button onclick="checkQuizAnswer(${index})">${answer}</button>`;
    });

    document.getElementById("answers").innerHTML = answersHTML;
}

function checkQuizAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
        totalScore++;
        alert("Correct Answer!");
    } else {
        alert("Wrong Answer! Try again next time.");
    }

    document.getElementById("answers").innerHTML = "";
    document.getElementById("nextBtn").hidden = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
        document.getElementById("nextBtn").hidden = true;
    } else {
        document.getElementById("questionBox").innerHTML =
            "<h3>Quiz Completed!</h3>";

        document.getElementById("score").innerText =
            "Your Score: " + totalScore + " / " + questions.length;

        document.getElementById("nextBtn").hidden = true;
    }
}

loadQuestion();
function checkPassword() {

    let password = document.getElementById("passwordInput").value;
    let result = document.getElementById("strengthResult");

    if (password.length < 6) {
        result.innerHTML = "Weak Password";
        result.style.color = "red";
    }
    else if (password.length < 10) {
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
    }
    else {
        result.innerHTML = "Strong Password";
        result.style.color = "lightgreen";
    }
}
function toggleMode() {
    document.body.classList.toggle("light-mode");
}
function showTip() {
    const tips = [
        "Never share your passwords with anyone.",
        "Avoid clicking suspicious links.",
        "Always enable two-factor authentication.",
        "Keep your software updated.",
        "Never share OTP with anyone."
    ];

    let randomTip = Math.floor(Math.random() * tips.length);

    document.getElementById("dailyTip").innerHTML = tips[randomTip];
}
document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("visitorName").value;
    let feedback = document.getElementById("visitorFeedback").value;

    document.getElementById("feedbackMessage").innerText =
        "Thank you, " + name + "! Your feedback has been received.";

    document.getElementById("feedbackForm").reset();
});