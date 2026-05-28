const questions = [

    {
        question: "Какой язык программирования чаще всего используют для веб-разработки?",
        answers: ["Python", "Java", "JavaScript", "C++"],
        correct: "JavaScript"
    },

    {
        question: "Что делает if?",
        answers: [
            "Повторяет блок кода",
            "Проверяет условие",
            "Объявляет переменную",
            "Завершает программу"
        ],
        correct: "Проверяет условие"
    },

    {
        question: "Что такое API?",
        answers: [
            "Готовый интерфейс для взаимодействия программ",
            "Язык разметки",
            "Тип базы данных",
            "Антивирусный протокол"
        ],
        correct: "Готовый интерфейс для взаимодействия программ"
    },

    {
        question: "Какой язык часто используют для анализа данных?",
        answers: ["Ruby", "PHP", "Python", "C++"],
        correct: "Python"
    },

    {
        question: "Что означает CSS?",
        answers: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: "Cascading Style Sheets"
    },

    {
        question: "Какой протокол безопасный?",
        answers: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correct: "HTTPS"
    },

    {
        question: "Что означает ошибка 404?",
        answers: [
            "Сервер перегружен",
            "Страница не найдена",
            "Нет доступа",
            "Неверный пароль"
        ],
        correct: "Страница не найдена"
    },

    {
        question: "Кто создал Python?",
        answers: [
            "Джеймс Гослинг",
            "Бьёрн Страуструп",
            "Гвидо ван Россум",
            "Юкихиро Мацумото"
        ],
        correct: "Гвидо ван Россум"
    },

    {
        question: "Что означает SQL?",
        answers: [
            "Structured Query Language",
            "Simple Question Language",
            "System Query Language",
            "Standard Query Logic"
        ],
        correct: "Structured Query Language"
    },

    {
        question: "Что означает RAM?",
        answers: [
            "Read And Modify",
            "Random Access Memory",
            "Real Application Memory",
            "Remote Access Machine"
        ],
        correct: "Random Access Memory"
    }

];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

const resultScreen = document.getElementById("result-screen");
const resultText = document.getElementById("result-text");

const restartBtn = document.getElementById("restart-btn");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

showQuestion();

function showQuestion() {

    answersElement.innerHTML = "";

    let current = questions[currentQuestion];

    questionElement.innerText = current.question;

    progressText.innerText =
        "Вопрос " + (currentQuestion + 1) + " из " + questions.length;

    let progressPercent =
    ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = progressPercent + "%";

    current.answers.forEach(function(answer) {

        const button = document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        button.addEventListener("click", function() {
            selectAnswer(button, current.correct);
        });

        answersElement.appendChild(button);

    });

}

function selectAnswer(button, correctAnswer) {

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(function(btn) {

        btn.disabled = true;

        if (btn.innerText === correctAnswer) {
            btn.classList.add("correct");
        }

    });

    if (button.innerText === correctAnswer) {

        score++;

    } else {

        button.classList.add("wrong");

    }

}

nextBtn.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

function showResult() {

    document.getElementById("quiz").classList.add("hidden");

    resultScreen.classList.remove("hidden");

    progressBar.style.width = "100%";

    resultText.innerText =
        "Правильных ответов: " +
        score +
        " из " +
        questions.length;

}

restartBtn.addEventListener("click", function() {

    currentQuestion = 0;

    score = 0;

    resultScreen.classList.add("hidden");

    document.getElementById("quiz").classList.remove("hidden");

    showQuestion();

});