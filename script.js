let questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Transfer Main Link", "Hyperlinks Text Made Logic", "Home Tool Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which tag is used for JavaScript?",
        options: ["<js>", "<javascript>", "<script>", "<code>"],
        answer: "<script>"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "/* */", "#", "<!-- -->"],
        answer: "//"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Sun Microsystems", "Netscape", "IBM"],
        answer: "Netscape"
    }
];

let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;


// SHUFFLE QUESTIONS

function shuffleQuestions() {
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
}


// DISPLAY QUESTION

function displayQuestion() {
    const q = shuffledQuestions[currentIndex];
    document.getElementById("question-text").innerText = q.question;

    const optionsDiv = document.getElementById("options-container");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        let btn = document.createElement("button");
        btn.className = "option";
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(btn);
    });
}


// TIMER

function startTimer() {
    timeLeft = 10;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            document.getElementById("feedback").innerText = "Time's up!";
        }
    }, 1000);
}


// CHECK ANSWER

function checkAnswer(selected) {
    clearInterval(timer);

    const correctAnswer = shuffledQuestions[currentIndex].answer;

    if (selected === correctAnswer) {
        score++;
        document.getElementById("feedback").innerText = "Correct!";
        document.getElementById("feedback").style.color = "green";
    } else {
        document.getElementById("feedback").innerText = `Incorrect! Correct answer: ${correctAnswer}`;
        document.getElementById("feedback").style.color = "red";
    }
}


// NEXT QUESTION

function nextQuestion() {
    currentIndex++;

    if (currentIndex >= shuffledQuestions.length) {
        endQuiz();
        return;
    }

    document.getElementById("feedback").innerText = "";
    displayQuestion();
    startTimer();
}


// START QUIZ

function startQuiz() {
    score = 0;
    currentIndex = 0;

    document.getElementById("quiz-container").classList.remove("hidden");
    document.getElementById("result-section").classList.add("hidden");

    shuffleQuestions();
    displayQuestion();
    startTimer();
}


// END QUIZ

function endQuiz() {
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("result-section").classList.remove("hidden");

    document.getElementById("final-score").innerText = `You scored ${score} out of ${questions.length}.`;
}
