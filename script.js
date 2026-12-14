
/* ==========================================
   QUIZORA - MULTI CATEGORY QUIZ APPLICATION
   ========================================== */

// 1. QUESTION DATABASE

const quizData = {

  aptitude: {
    title: "APTITUDE",

    questions: [
      {
        question: "What is 25% of 240?",
        options: ["40", "50", "60", "80"],
        answer: 2,
        explanation: "25% of 240 = (25 / 100) × 240 = 60."
      },
      {
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "30", "32"],
        answer: 3,
        explanation: "Each number is multiplied by 2. Therefore, 16 × 2 = 32."
      },
      {
        question: "A train travels 120 km in 2 hours. What is its speed?",
        options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
        answer: 2,
        explanation: "Speed = Distance / Time = 120 / 2 = 60 km/h."
      },
      {
        question: "If 5 workers finish a job in 10 days, how many worker-days are needed?",
        options: ["15", "25", "50", "100"],
        answer: 2,
        explanation: "Total work = 5 × 10 = 50 worker-days."
      },
      {
        question: "Choose the odd one out.",
        options: ["Apple", "Mango", "Carrot", "Banana"],
        answer: 2,
        explanation: "Carrot is a vegetable, while the others are fruits."
      }
    ]
  },

  web: {
    title: "WEB DEVELOPMENT",

    questions: [
      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explanation: "The anchor tag <a> creates hyperlinks using the href attribute."
      },
      {
        question: "Which CSS property changes the text colour?",
        options: ["font-style", "background", "color", "text-size"],
        answer: 2,
        explanation: "The CSS color property controls the colour of text."
      },
      {
        question: "Which keyword declares a block-scoped variable that can be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: 1,
        explanation: "let declares a block-scoped variable that can be reassigned."
      },
      {
        question: "What does CSS stand for?",
        options: [
          "Computer Style Sheets",
          "Creative Style System",
          "Cascading Style Sheets",
          "Colourful Style Sheets"
        ],
        answer: 2,
        explanation: "CSS stands for Cascading Style Sheets."
      },
      {
        question: "Which JavaScript method selects an element by its ID?",
        options: [
          "getElementById()",
          "queryById()",
          "selectElement()",
          "getClass()"
        ],
        answer: 0,
        explanation: "document.getElementById() selects an HTML element using its ID."
      }
    ]
  },

  python: {
    title: "PYTHON",

    questions: [
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "--"],
        answer: 1,
        explanation: "The # symbol is used for single-line comments in Python."
      },
      {
        question: "Which data type stores True or False?",
        options: ["int", "str", "bool", "float"],
        answer: 2,
        explanation: "The bool data type represents Boolean values: True and False."
      },
      {
        question: "Which keyword defines a function in Python?",
        options: ["function", "define", "def", "fun"],
        answer: 2,
        explanation: "The def keyword is used to define a function in Python."
      },
      {
        question: "What is the output of print(3 ** 2)?",
        options: ["6", "9", "8", "5"],
        answer: 1,
        explanation: "The ** operator performs exponentiation. 3² = 9."
      },
      {
        question: "Which collection stores data as key-value pairs?",
        options: ["List", "Tuple", "Set", "Dictionary"],
        answer: 3,
        explanation: "A Python dictionary stores information as key-value pairs."
      }
    ]
  },

  java: {
    title: "JAVA",

    questions: [
      {
        question: "Which keyword is used to create a class in Java?",
        options: ["class", "define", "struct", "object"],
        answer: 0,
        explanation: "The class keyword declares a class in Java."
      },
      {
        question: "Which concept allows one class to acquire another class's properties?",
        options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
        answer: 1,
        explanation: "Inheritance allows a class to acquire properties and methods from another class."
      },
      {
        question: "Which method is the entry point of a standard Java application?",
        options: ["start()", "run()", "main()", "execute()"],
        answer: 2,
        explanation: "The main() method is the standard entry point of a Java application."
      },
      {
        question: "Which keyword is used to create an object in Java?",
        options: ["class", "new", "this", "static"],
        answer: 1,
        explanation: "The new keyword creates an object and allocates memory for it."
      },
      {
        question: "Which construct is generally used to handle exceptions?",
        options: ["try-catch", "if-else", "for-loop", "switch"],
        answer: 0,
        explanation: "The try-catch construct is used to handle exceptions in Java."
      }
    ]
  },

  ai: {
    title: "ARTIFICIAL INTELLIGENCE",

    questions: [
      {
        question: "What does AI stand for?",
        options: [
          "Automated Information",
          "Artificial Intelligence",
          "Advanced Internet",
          "Applied Integration"
        ],
        answer: 1,
        explanation: "AI stands for Artificial Intelligence, which enables machines to perform tasks associated with human intelligence."
      },
      {
        question: "Which of the following is a machine learning type?",
        options: [
          "Supervised Learning",
          "Manual Learning",
          "Fixed Learning",
          "Static Learning"
        ],
        answer: 0,
        explanation: "Supervised learning trains a model using labelled training data."
      },
      {
        question: "What is the primary purpose of a neural network?",
        options: [
          "Store files",
          "Connect computers",
          "Learn patterns from data",
          "Design websites"
        ],
        answer: 2,
        explanation: "Neural networks learn patterns and relationships from data."
      },
      {
        question: "Which algorithm is commonly used for classification?",
        options: [
          "K-Nearest Neighbours",
          "Bubble Sort",
          "Binary Search",
          "Merge Sort"
        ],
        answer: 0,
        explanation: "K-Nearest Neighbours is a supervised machine learning algorithm commonly used for classification."
      },
      {
        question: "What does NLP stand for in AI?",
        options: [
          "Natural Language Processing",
          "Network Learning Program",
          "Numeric Logic Processing",
          "Neural Language Programming"
        ],
        answer: 0,
        explanation: "Natural Language Processing helps computers understand and work with human language."
      }
    ]
  }

};


// 2. QUIZ STATE

let selectedCategory = "";
let questions = [];
let currentIndex = 0;
let score = 0;
let correctAnswers = 0;
let hasAnswered = false;


// 3. HTML ELEMENT REFERENCES

const welcomeScreen = document.getElementById("welcomeScreen");
const categoryScreen = document.getElementById("categoryScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");


// 4. NAVIGATION

document.getElementById("startButton").addEventListener("click", () => {

  welcomeScreen.classList.add("hidden");
  categoryScreen.classList.remove("hidden");

  document.getElementById("categories").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});

document.getElementById("backHome").addEventListener("click", () => {

  categoryScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");

});


// 5. CATEGORY SELECTION

document.querySelectorAll(".subject-card").forEach(card => {

  card.addEventListener("click", () => {

    const category = card.dataset.category;

    startCategoryQuiz(category);

  });

});


// 6. START QUIZ

function startCategoryQuiz(category) {

  if (!quizData[category]) return;

  selectedCategory = category;
  questions = quizData[category].questions;

  currentIndex = 0;
  score = 0;
  correctAnswers = 0;

  welcomeScreen.classList.add("hidden");
  categoryScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");

  quizScreen.classList.remove("hidden");

  document.getElementById("quizCategory").textContent =
    quizData[category].title + " CHALLENGE";

  showQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// 7. DISPLAY QUESTION

function showQuestion() {

  hasAnswered = false;

  const current = questions[currentIndex];
  const total = questions.length;

  questionText.textContent = current.question;

  document.getElementById("questionNumber").textContent =
    String(currentIndex + 1).padStart(2, "0");

  const progress = ((currentIndex + 1) / total) * 100;

  document.getElementById("progressFill").style.width =
    `${progress}%`;

  document.getElementById("progressPercent").textContent =
    `${Math.round(progress)}%`;

  optionsContainer.innerHTML = "";

  feedback.className = "feedback hidden";
  feedback.textContent = "";

  document.getElementById("answeredText").textContent =
    "Choose your answer";

  nextButton.disabled = true;

  nextButton.innerHTML =
    currentIndex === total - 1
      ? 'View Results <span>→</span>'
      : 'Next Question <span>→</span>';

  const letters = ["A", "B", "C", "D"];

  current.options.forEach((option, index) => {

    const button = document.createElement("button");

    button.className = "option-button";

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = letters[index];

    const text = document.createElement("span");
    text.textContent = option;

    button.append(letter, text);

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    optionsContainer.appendChild(button);

  });

  document.getElementById("liveScore").textContent =
    `SCORE: ${score}`;

}


// 8. CHECK ANSWER

function selectAnswer(selectedIndex) {

  if (hasAnswered) return;

  hasAnswered = true;

  const current = questions[currentIndex];

  const buttons =
    optionsContainer.querySelectorAll(".option-button");

  buttons.forEach(button => {
    button.disabled = true;
  });

  const isCorrect = selectedIndex === current.answer;

  if (isCorrect) {

    score += 10;
    correctAnswers++;

    buttons[selectedIndex].classList.add("correct");

    feedback.className = "feedback success";

    feedback.textContent =
      `✓ Correct! ${current.explanation}`;

  } else {

    buttons[selectedIndex].classList.add("incorrect");

    buttons[current.answer].classList.add("correct");

    feedback.className = "feedback error";

    feedback.textContent =
      `✕ Incorrect. Correct answer: ${current.options[current.answer]}. ${current.explanation}`;

  }

  document.getElementById("liveScore").textContent =
    `SCORE: ${score}`;

  document.getElementById("answeredText").textContent =
    isCorrect
      ? "Well done! +10 points"
      : "Keep learning!";

  nextButton.disabled = false;

}


// 9. NEXT QUESTION

nextButton.addEventListener("click", () => {

  if (!hasAnswered) return;

  currentIndex++;

  if (currentIndex < questions.length) {

    showQuestion();

  } else {

    showResults();

  }

});


// 10. DISPLAY RESULTS

function showResults() {

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = questions.length;
  const wrongAnswers = total - correctAnswers;
  const maximumScore = total * 10;

  const percentage =
    Math.round((correctAnswers / total) * 100);

  document.getElementById("finalScore").textContent =
    score;

  document.getElementById("maximumScore").textContent =
    `/${maximumScore}`;

  document.getElementById("scorePercentage").textContent =
    `${percentage}% Accuracy`;

  document.getElementById("scoreFill").style.width =
    `${percentage}%`;

  document.getElementById("correctCount").textContent =
    correctAnswers;

  document.getElementById("wrongCount").textContent =
    wrongAnswers;

  document.getElementById("totalAnswered").textContent =
    total;

  document.getElementById("resultCategory").textContent =
    `CATEGORY: ${quizData[selectedCategory].title}`;

  let heading;
  let description;
  let icon;

  if (percentage >= 80) {

    heading = "Outstanding Work!";
    description =
      "Excellent performance! You have a strong understanding of this subject.";
    icon = "🏆";

  } else if (percentage >= 50) {

    heading = "Great Effort!";
    description =
      "Good job! Keep practising to improve your knowledge.";
    icon = "🌟";

  } else {

    heading = "Keep Learning!";
    description =
      "Every attempt makes you better. Practise and try again!";
    icon = "🚀";

  }

  document.getElementById("resultHeading").textContent =
    heading;

  document.getElementById("resultDescription").textContent =
    description;

  document.getElementById("resultIcon").textContent =
    icon;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// 11. RESTART SAME QUIZ

document.getElementById("restartButton").addEventListener("click", () => {

  startCategoryQuiz(selectedCategory);

});


// 12. SELECT ANOTHER CATEGORY

document.getElementById("categoriesButton").addEventListener("click", () => {

  resultScreen.classList.add("hidden");
  categoryScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// 13. EXIT QUIZ

document.getElementById("exitQuiz").addEventListener("click", () => {

  const shouldExit = confirm(
    "Are you sure you want to exit this quiz? Your current progress will be lost."
  );

  if (shouldExit) {

    quizScreen.classList.add("hidden");
    categoryScreen.classList.remove("hidden");

    currentIndex = 0;
    score = 0;
    correctAnswers = 0;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }

});
