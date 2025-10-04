
    const QUESTIONS = [
    { text: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 1 },
    { text: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: 2 },
    { text: "Which language runs in a web browser?", options: ["Python", "C#", "Java", "JavaScript"], answer: 3 },
    { text: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Syntax"], answer: 0 },
    { text: "Which of these is NOT a JS framework/library?", options: ["React", "Angular", "Laravel", "Vue"], answer: 2 }
    ];

    const QUESTION_TIME = 15;
    let current = 0, score = 0, timer, timeLeft = QUESTION_TIME;

    const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultScreen = document.getElementById("result-screen");

    const questionNumber = document.getElementById("question-number");
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options");
    const timerEl = document.getElementById("timer");
    const scoreText = document.getElementById("score-text");

    document.getElementById("start-btn").onclick = startQuiz;
    document.getElementById("next-btn").onclick = nextQuestion;
    document.getElementById("prev-btn").onclick = prevQuestion;
    document.getElementById("restart-btn").onclick = restartQuiz;

    function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    current = 0;
    score = 0;
    showQuestion();
    }

    function showQuestion() {
    resetState();
    const q = QUESTIONS[current];
    questionNumber.textContent = `Question ${current+1} of ${QUESTIONS.length}`;
    questionText.textContent = q.text;

    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(btn, idx);
        optionsContainer.appendChild(btn);
    });

    timeLeft = QUESTION_TIME;
    updateTimer();
    clearInterval(timer);
    timer = setInterval(countdown, 1000);
    }

    function resetState() {
    clearInterval(timer);
    optionsContainer.innerHTML = "";
    timerEl.textContent = "";
    }

    function selectAnswer(btn, idx) {
    const q = QUESTIONS[current];
    const buttons = optionsContainer.querySelectorAll("button");
    buttons.forEach(b => b.disabled = true);

    if (idx === q.answer) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        buttons[q.answer].classList.add("correct");
    }
    clearInterval(timer);
    }

    function countdown() {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
        clearInterval(timer);
        autoMark();
    }
    }

    function updateTimer() {
    timerEl.textContent = `  Time left: ${timeLeft}s`;
    }

    function autoMark() {
    const q = QUESTIONS[current];
    const buttons = optionsContainer.querySelectorAll("button");
    buttons.forEach(b => b.disabled = true);
    buttons[q.answer].classList.add("correct");
    }

    function nextQuestion() {
    if (current < QUESTIONS.length - 1) {
        current++;
        showQuestion();
    } else {
        showResult();
    }
    }

    function prevQuestion() {
    if (current > 0) {
        current--;
        showQuestion();
    }
    }

    function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} out of ${QUESTIONS.length}`;
    }

    function restartQuiz() {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    }

