
let currentLanguage = "en";

const questions = [
    {
        questionEn: "1. What should you do with a suspicious link?",
        questionTa: "1. சந்தேகத்திற்குரிய லிங்க் வந்தால் என்ன செய்ய வேண்டும்?",
        answersEn: ["Click it", "Ignore and report it", "Share it"],
        answersTa: ["கிளிக் செய்ய வேண்டும்", "புறக்கணித்து புகாரளிக்க வேண்டும்", "மற்றவர்களுடன் பகிர வேண்டும்"],
        correct: 1
    },
    {
        questionEn: "2. Should you share your OTP?",
        questionTa: "2. உங்கள் OTP-ஐ மற்றவர்களுடன் பகிரலாமா?",
        answersEn: ["Yes", "No", "Sometimes"],
        answersTa: ["ஆம்", "இல்லை", "சில நேரங்களில்"],
        correct: 1
    },
    {
        questionEn: "3. Which is a strong password?",
        questionTa: "3. கீழே உள்ளவற்றில் எது வலுவான கடவுச்சொல்?",
        answersEn: ["123456", "password", "River@84#Cloud"],
        answersTa: ["123456", "password", "River@84#Cloud"],
        correct: 2
    },
    {
        questionEn: "4. What does HTTPS indicate?",
        questionTa: "4. HTTPS எதைக் குறிக்கிறது?",
        answersEn: ["Secure connection", "Free internet", "Fast website"],
        answersTa: ["பாதுகாப்பான இணைப்பு", "இலவச இணையம்", "வேகமான இணையம்"],
        correct: 0
    },
    {
        questionEn: "5. What should you do with unknown emails?",
        questionTa: "5. தெரியாத மின்னஞ்சல்கள் வந்தால் என்ன செய்ய வேண்டும்?",
        answersEn: ["Open every link", "Reply immediately", "Verify before responding"],
        answersTa: ["எல்லா லிங்குகளையும் திறக்க வேண்டும்", "உடனே பதிலளிக்க வேண்டும்", "பதிலளிக்கும் முன் சரிபார்க்க வேண்டும்"],
        correct: 2
    }
];

let currentQuestion = 0;
let totalScore = 0;

function loadQuestion() {
    let q = questions[currentQuestion];

    let questionText = currentLanguage === "ta"
        ? q.questionTa : q.questionEn;

    let answers = currentLanguage === "ta"
        ? q.answersTa : q.answersEn;

    document.getElementById("question").innerText = questionText;

    let progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById("progressBar").style.width = progress + "%";

    document.getElementById("progressText").innerText =
        currentLanguage === "ta"
        ? "கேள்வி " + (currentQuestion + 1) + " / " + questions.length
        : "Question " + (currentQuestion + 1) + " of " + questions.length;

    let answersHTML = "";

    answers.forEach((answer, index) => {
        answersHTML += `<button onclick="checkQuizAnswer(${index})">${answer}</button>`;
    });

    document.getElementById("answers").innerHTML = answersHTML;
}

function checkQuizAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
        totalScore++;
        alert(currentLanguage === "ta" ? "சரியான பதில்!" : "Correct Answer!");
    } else {
        alert(currentLanguage === "ta"
            ? "தவறான பதில்! மீண்டும் முயற்சி செய்யுங்கள்."
            : "Wrong Answer! Try again next time.");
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
            currentLanguage === "ta"
            ? "<h3>வினாடி வினா முடிந்தது!</h3>"
            : "<h3>Quiz Completed!</h3>";

        document.getElementById("score").innerText =
            currentLanguage === "ta"
            ? "உங்கள் மதிப்பெண்: " + totalScore + " / " + questions.length
            : "Your Score: " + totalScore + " / " + questions.length;

        document.getElementById("nextBtn").hidden = true;
    }
}

function checkPassword() {
    let password = document.getElementById("passwordInput").value;
    let result = document.getElementById("strengthResult");

    if (password.length < 6) {
        result.innerHTML = "Weak Password";
        result.style.color = "red";
    } else if (password.length < 10) {
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
    } else {
        result.innerHTML = "Strong Password";
        result.style.color = "lightgreen";
    }
}

function toggleMode() {
    document.body.classList.toggle("light-mode");
}

function changeLanguage(language) {
    currentLanguage = language;

    if (language === "ta") {
        document.querySelector("h1").innerText = "இணையப் பாதுகாப்பு விழிப்புணர்வு";
        document.getElementById("heroTitle").innerText = "உங்கள் இணையப் பாதுகாப்பு முக்கியம்!";
        document.getElementById("heroText").innerText = "கிளிக் செய்வதற்கு முன் சிந்தியுங்கள். இணையத்தில் பாதுகாப்பாக இருங்கள்.";

        document.getElementById("passwordTitle").innerText = "கடவுச்சொல் பாதுகாப்பு";
        document.getElementById("passwordText").innerText = "வலுவான கடவுச்சொற்கள் மூலம் உங்கள் கணக்குகளைப் பாதுகாக்கவும்.";
        document.getElementById("pass1").innerText = "நீளமான மற்றும் தனித்துவமான கடவுச்சொற்களைப் பயன்படுத்தவும்.";
        document.getElementById("pass2").innerText = "உங்கள் கடவுச்சொற்களை யாரிடமும் பகிர வேண்டாம்.";
        document.getElementById("pass3").innerText = "இரண்டு-அடுக்கு அங்கீகாரத்தை இயக்கவும்.";
        document.getElementById("pass4").innerText = "தனிப்பட்ட தகவல்களைக் கடவுச்சொல்லாகப் பயன்படுத்த வேண்டாம்.";

        document.getElementById("phishingTitle").innerText = "Phishing மோசடி விழிப்புணர்வு";
        document.getElementById("phishingText").innerText = "தனிப்பட்ட தகவல்களைத் திருட இணையத்தில் செய்யப்படும் மோசடியே Phishing.";
        document.getElementById("phish1").innerText = "தெரியாத இணைப்புகளைக் கிளிக் செய்யாதீர்கள்.";
        document.getElementById("phish2").innerText = "மின்னஞ்சல் அனுப்பியவரின் முகவரியைச் சரிபார்க்கவும்.";
        document.getElementById("phish3").innerText = "OTP-ஐ யாரிடமும் பகிர வேண்டாம்.";
        document.getElementById("phish4").innerText = "சந்தேகத்திற்குரிய செய்திகளைப் புகாரளிக்கவும்.";

        document.getElementById("quizTitle").innerText = "இணையப் பாதுகாப்பு வினாடி வினா";
        document.getElementById("nextBtn").innerText = "அடுத்த கேள்வி";

    } else {
        document.querySelector("h1").innerText = "Cyber Safety Awareness";
        document.getElementById("heroTitle").innerText = "Your Digital Safety Matters!";
        document.getElementById("heroText").innerText = "Think Before You Click. Stay Safe Online.";

        document.getElementById("passwordTitle").innerText = "Password Safety";
        document.getElementById("passwordText").innerText = "Protect your accounts with strong passwords.";
        document.getElementById("pass1").innerText = "Use long and unique passwords.";
        document.getElementById("pass2").innerText = "Never share your passwords.";
        document.getElementById("pass3").innerText = "Enable Two-Factor Authentication.";
        document.getElementById("pass4").innerText = "Avoid using personal information.";

        document.getElementById("phishingTitle").innerText = "Phishing Awareness";
        document.getElementById("phishingText").innerText = "Phishing is an online scam used to steal personal information.";
        document.getElementById("phish1").innerText = "Don't click unknown links.";
        document.getElementById("phish2").innerText = "Check the sender's email address.";
        document.getElementById("phish3").innerText = "Never share OTPs.";
        document.getElementById("phish4").innerText = "Report suspicious messages.";

        document.getElementById("quizTitle").innerText = "Cyber Safety Quiz";
        document.getElementById("nextBtn").innerText = "Next Question";
    }

    loadQuestion();
}

// Feedback Form
let feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("visitorName").value;

        document.getElementById("feedbackMessage").innerText =
            "Thank you, " + name + "! Your feedback has been received.";

        feedbackForm.reset();
    });
}

loadQuestion();



