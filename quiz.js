let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const scoreElement = document.getElementById("score");

function showQuestion() {
  const q = questions[currentQuestion];
  questionElement.textContent = q.question;

  const buttons = optionsContainer.querySelectorAll("button");
  buttons.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.onclick = () => checkAnswer(q.options[index]);
  });

  scoreElement.textContent = `Score: ${score}`;
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionElement.textContent = `🎉 Quiz Complete!`;
  optionsContainer.innerHTML = `<p>Your final score is <strong>${score}</strong> out of ${questions.length}</p>
    <button class="option-btn" onclick="location.reload()">Try Again</button>`;
}

showQuestion();
