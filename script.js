const steps = [
  {
    title: "🎯 A Special Puzzle Just for You!",
    progress: 16.67,
    question: "Welcome to a journey of appreciation! Are you ready to unlock something special?",
    input: false,
    buttonText: "Let's Begin! 🚀"
  },
  {
    title: "💻 Puzzle #1 - Coding Logic",
    progress: 33.33,
    question: 'In Python, what keyword is used to create a function?\n___ calculate_grade():',
    answer: 'def',
    inputType: 'text',
    placeholder: 'Enter the keyword',
    errorHint: 'Hint: The keyword to define a function in Python!',
    buttonText: "Submit Answer ⚡"
  },
  {
    title: "🌐 Puzzle #2 - Web Development",
    progress: 50,
    question: 'Which HTML tag is used to create the largest heading on a webpage?',
    answer: 'h1',
    inputType: 'text',
    placeholder: 'Enter the tag (e.g., h1)',
    errorHint: 'Think: The biggest heading tag in HTML!',
    buttonText: "Submit Answer 🎯"
  },
 {
  title: "⚡ Puzzle #3 - JavaScript",
  progress: 66.67,
  question: "What are the four parts of an HTTP request?",
  answer: "method, headers, body, query",
  inputType: "text",
  placeholder: "Enter the four parts",
  errorHint: "Hint: Think request structure, not math!",
  buttonText: "Submit Answer ✅"
},
 {
  title: "📚 Puzzle #4 - IT Library Logic",
  progress: 100,
  question: "What is an IT library?",
  answer: "a collection of reusable code",
  inputType: "text",
  placeholder: "Enter your answer",
  errorHint: "Think like a developer — what helps you avoid reinventing the wheel?",
  buttonText: "Submit Answer 💾"
},
 {
        title: "🧹 Final Puzzle - Data Cleanup Duty",
        progress: 100,
        question: "In SQL, what is 'dirty data'?",
        inputType: "text",
        placeholder: "Type anything you think",
        errorHint: "No wrong answers here — let your thoughts flow!",
        buttonText: "Unlock the Message 💖",
        isFinal: true
      }
    ];


let currentStep = 0;

function renderStep() {
  const step = steps[currentStep];
  const container = document.getElementById("steps");
  container.innerHTML = `
    <div class="puzzle-step active">
      <h2>${step.title}</h2>
      <div class="progress-bar"><div class="progress-fill" style="width: ${step.progress}%"></div></div>
      <p class="question">${step.question}</p>
      ${step.input !== false ? `<input type="${step.inputType}" id="answer" placeholder="${step.placeholder}" />` : ''}
      <button onclick="${step.input !== false ? 'checkAnswer()' : 'nextStep()'}">${step.buttonText}</button>
      <div class="error" id="error"></div>
    </div>
  `;
}

function checkAnswer() {
  const input = document.getElementById("answer").value.trim().toLowerCase();
  const step = steps[currentStep];
  const errorBox = document.getElementById("error");

  if (step.isFinal) {
    nextStep(); // Skip validation, accept any input
    return;
  }

  if (step.answer && input === step.answer.toString().toLowerCase()) {
    nextStep();
  } else {
    errorBox.textContent = step.errorHint;
    errorBox.classList.add("show");
  }
}

function nextStep() {
  currentStep++;
  if (currentStep < steps.length) {
    renderStep();
  } else {
    document.getElementById("steps").style.display = "none";
    document.getElementById("final").classList.add("active");
    startConfetti();
    startHearts();
  }
}

function startConfetti() {
  const celebration = document.getElementById("celebration");
  const colors = ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.classList.add('confetti');
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 3 + 's';
      celebration.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);
    }, i * 100);
  }
}

function startHearts() {
  const container = document.getElementById("hearts");
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💜";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 2 + "s";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }, 800);
}


document.addEventListener("DOMContentLoaded", renderStep);
document.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const btn = document.querySelector(".puzzle-step.active button");
    if (btn) btn.click();
  }
});
