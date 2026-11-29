// Questions array storing question text, multiple-choice options, and correct answer
const questions = [
  {
    question: "Which HTML element is most appropriate for introductory or navigational content?",
    options: ["<section>", "<header>", "<aside>", "<article>"],
    answer: "<header>"
  },
  {
    question: "Which CSS property controls the spacing outside an element's border?",
    options: ["padding", "gap", "margin", "inset"],
    answer: "margin"
  },
  {
    question: "Which JavaScript method removes and returns the last element of an array?",
    options: ["shift()", "pop()", "splice()", "slice()"],
    answer: "pop()"
  },
  {
    question: "What does `===` check in JavaScript?",
    options: [
      "Value equality with type coercion",
      "Reference identity only",
      "Strict equality of both value and type",
      "Assignment of a value"
    ],
    answer: "Strict equality of both value and type"
  },
  {
    question: "Which CSS layout model is best suited for a single row or column with flexible alignment?",
    options: ["Flexbox", "Float", "Table layout", "Position static"],
    answer: "Flexbox"
  }
];

const TIME_PER_QUESTION = 15; // seconds

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;
let isAnswered = false;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackSectionEl = document.getElementById("feedback-section");
const feedbackTextEl = document.getElementById("feedback-text");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreDisplayEl = document.getElementById("score-display");

// Randomly shuffles a copy of the questions array (Fisher-Yates algorithm)
function shuffleQuestions() {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Starts or resets the countdown timer for the current question
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIME_PER_QUESTION;
  updateTimerUI();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerUI() {
  timerEl.innerHTML = `Time Left: <strong>${timeLeft}s</strong>`;
  if (timeLeft <= 5) {
    timerEl.classList.add("warning");
  } else {
    timerEl.classList.remove("warning");
  }
}

function handleTimeOut() {
  if (isAnswered) return;
  isAnswered = true;
  submitBtn.disabled = true;

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const optionButtons = optionsContainerEl.querySelectorAll(".option-btn");

  optionButtons.forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.option === currentQuestion.answer) {
      btn.classList.add("correct");
    }
  });

  showFeedback(
    false,
    `Time's up! The correct answer is "${currentQuestion.answer}".`
  );

  nextBtn.textContent =
    currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";
  nextBtn.classList.remove("hidden");
}

// Displays the current question and its answer options
function displayQuestion() {
  isAnswered = false;
  selectedOption = null;
  submitBtn.disabled = true;
  submitBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  feedbackSectionEl.classList.add("hidden");
  feedbackSectionEl.classList.remove("correct", "incorrect");

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionTextEl.textContent = currentQuestion.question;
  optionsContainerEl.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.textContent = option;
    button.dataset.option = option;

    button.addEventListener("click", () => {
      if (isAnswered) return;
      selectedOption = option;
      submitBtn.disabled = false;

      optionsContainerEl.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.remove("selected");
      });
      button.classList.add("selected");
    });

    optionsContainerEl.appendChild(button);
  });

  startTimer();
}

function showFeedback(isCorrect, message) {
  feedbackTextEl.textContent = message;
  feedbackSectionEl.classList.remove("hidden", "correct", "incorrect");
  feedbackSectionEl.classList.add(isCorrect ? "correct" : "incorrect");
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer() {
  if (!selectedOption || isAnswered) return;

  isAnswered = true;
  clearInterval(timerInterval);
  submitBtn.disabled = true;

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const isCorrect = selectedOption === currentQuestion.answer;
  const optionButtons = optionsContainerEl.querySelectorAll(".option-btn");

  optionButtons.forEach((btn) => {
    btn.disabled = true;
    const optionValue = btn.dataset.option;

    if (optionValue === currentQuestion.answer) {
      btn.classList.add("correct");
    } else if (optionValue === selectedOption && !isCorrect) {
      btn.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreDisplayEl.textContent = `Current Score: ${score}`;
    showFeedback(true, "Correct! Well done.");
  } else {
    showFeedback(
      false,
      `Incorrect. The correct answer is "${currentQuestion.answer}".`
    );
  }

  nextBtn.textContent =
    currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";
  nextBtn.classList.remove("hidden");
}

function showFinalResults() {
  clearInterval(timerInterval);
  questionCounterEl.textContent = "Quiz Completed";
  timerEl.classList.remove("warning");
  timerEl.innerHTML = "Time Left: <strong>--</strong>";
  questionTextEl.textContent = "You have completed the quiz!";
  optionsContainerEl.innerHTML = "";
  feedbackSectionEl.classList.add("hidden");

  submitBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");

  const percentage = Math.round((score / shuffledQuestions.length) * 100);
  scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length} (${percentage}%)`;
}

// Moves to the next question, resetting the timer and updating the score display
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    showFinalResults();
  }
}

// Starts the quiz by shuffling questions, displaying the first question, and starting the timer
function startQuiz() {
  clearInterval(timerInterval);
  shuffledQuestions = shuffleQuestions();
  currentQuestionIndex = 0;
  score = 0;
  selectedOption = null;
  isAnswered = false;

  scoreDisplayEl.textContent = `Current Score: ${score}`;
  restartBtn.classList.add("hidden");
  displayQuestion();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
startQuiz();