const quiz = [
  {
    question: "What is 2 + 2?",
    options: ["2", "3", "4", "5"],
    answer: "4"
  },
  {
    question: "Capital of India?",
    options: ["Mumbai", "Delhi", "Pune", "Nashik"],
    answer: "Delhi"
  },
  {
    question: "Which language is used for web?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML"
  }
];

// Random questions
quiz.sort(() => Math.random() - 0.5);

let current = 0;
let score = 0;
let time = 30;
let timer;

// Start Quiz
function startQuiz() {
  let name = document.getElementById("username").value;

  if (name === "") {
    alert("Enter name first!");
    return;
  }

  document.getElementById("login").style.display = "none";
  document.getElementById("quiz-container").style.display = "block";

  loadQuestion();
  startTimer();
}

// Load Question
function loadQuestion() {
  clearInterval(timer);
  time = 30;
  document.getElementById("timer").innerText = "Time: " + time;

  let q = quiz[current];
  document.getElementById("question").innerText = q.question;

  let options = document.getElementsByClassName("option");

  for (let i = 0; i < options.length; i++) {
    options[i].innerText = q.options[i];

    options[i].onclick = function () {
      if (this.innerText === q.answer) {
        score++;
      }
      nextQuestion();
    };
  }

  startTimer();
}

// Timer
function startTimer() {
  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = "Time: " + time;

    if (time === 0) {
      nextQuestion();
    }
  }, 1000);
}

// Next Question
function nextQuestion() {
  clearInterval(timer);
  current++;

  if (current < quiz.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// Show Result
function showResult() {
  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("result").style.display = "block";

  document.getElementById("finalScore").innerText =
    "Your Score: " + score + " / " + quiz.length;
}