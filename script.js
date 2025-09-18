// --- All 50 Questions ---
const questions = [
    // Easy Level
    { question: "I'm used to send electronic messages from one person to another. What am I?", answer: '✉️' },
    { question: 'You tap on me to take a picture. What am I?', answer: '📷' },
    { question: 'I represent the "brain" of a computer or an artificial intelligence. What am I?', answer: '🧠' },
    { question: 'I am a machine built to automatically carry out complex tasks, often looking humanoid. What am I?', answer: '🤖' },
    { question: "I show data trends, often with a line that's going up and to the right. What am I?", answer: '📈' },
    { question: 'I\'m the gear that represents the "settings" menu in an app or system. What am I?', answer: '⚙️' },
    { question: 'I represent the worldwide network of computers you use to access websites. What am I?', answer: '🌐' },
    { question: 'You use me to look for specific information or to "zoom in" on data. What am I?', answer: '🔍' },
    { question: "I'm a symbol for a connection between two data points or web pages. What am I?", answer: '🔗' },
    { question: 'I represent a great idea or a moment of new understanding from your data. What am I?', answer: '💡' },
    { question: 'I represent the goal or "bullseye" you want your machine learning model to hit. What am I?', answer: '🎯' },
    { question: 'I\'m used to categorize or "label" your data for training a model. What am I?', answer: '🏷️' },
    { question: 'I represent a collection of information, like a dataset or a library of knowledge. What am I?', answer: '📚' },
    { question: 'I am a warning sign that there might be an error in your code or model. What am I?', answer: '⚠️' },
    { question: 'In binary classification, I can represent a "true," "yes," or positive outcome. What am I?', answer: '👍' },
    // Intermediate Level
    { question: "I represent a mistake or error in a computer program's code. What am I?", answer: '🐛' },
    { question: 'I am a small piece of data that websites store on your computer to remember you. What am I?', answer: '🍪' },
    { question: 'This reptile is also the name of a very popular programming language for data science. What is it?', answer: '🐍' },
    { question: 'This animal is in the name of a famous Python library used for data manipulation and analysis. What is it?', answer: '🐼' },
    { question: 'I represent a model that makes predictions using a branching structure, like in a forest. What am I?', answer: '🌳' },
    { question: "I'm a structure of digitally linked blocks, famous for its use in cryptocurrency. What am I?", answer: '⛓️' },
    { question: 'I am a security system that acts as a barrier to protect a trusted network from threats. What am I?', answer: '🛡️' },
    { question: "I'm the secret code used to unlock or decrypt protected information. What am I?", answer: '🔑' },
    { question: 'I represent a model that is too simple and fails to capture the complexity of the data, often shown by a downward trend. What am I?', answer: '📉' },
    { question: 'I symbolize the process of cleaning and preparing raw data before it can be used. What am I?', answer: '🧹' },
    { question: 'This chart is used to show percentages or proportions of a whole. What is it?', answer: '🥧' },
    { question: 'This large sea mammal represents a popular containerization platform for software. What is it?', answer: '🐳' },
    { question: "I represent the weights or importance assigned to features in a model. What am I?", answer: '⚖️' },
    { question: "I represent a continuous stream or flow of data in a pipeline. What am I?", answer: '🌊' },
    { question: 'I represent the structure of a neural network or the world wide web. What am I?', answer: '🕸️' },
    // Advanced Level
    { question: 'In peer-to-peer file sharing, I represent the user who provides the initial, complete file. What am I?', answer: '🌱' },
    { question: 'I am a hyperlink that points to a specific location within the same webpage. What am I?', answer: '⚓' },
    { question: 'I am a type of malware that disguises itself as a legitimate program, named after a famous wooden gift from Greek mythology. What am I?', answer: '🐴' },
    { question: 'I represent an automated program that "crawls" websites to collect data. What am I?', answer: '🕷️' },
    { question: 'This fruit is in the name of a tiny, single-board computer often used for AI and robotics projects. What is it?', answer: '🍓' },
    { question: 'I represent the "backwards" step in training a neural network where errors are used to adjust weights. What am I?', answer: '🔙' },
    { question: 'This represents a grouping of similar data points found using unsupervised learning algorithms. What is it?', answer: '🍇' },
    { question: 'This represents the "kernel trick" in Support Vector Machines, a concept which shares its name with part of a corn stalk. What is it?', answer: '🌽' },
    { question: "I represent a unique digital signature for a file or a block of data, often used in version control. What am I?", answer: '#️⃣' },
    { question: 'I represent a model that has learned the training data too well, including its noise, causing it to perform poorly on new data.', answer: '〰️' },
    { question: 'This celestial body shares its name with a popular open-source tool for creating interactive data science "notebooks". What is it?', answer: '🪐' },
    { question: 'I represent the "gradient" in an optimization algorithm, which is like finding the steepest path down a hill. What am I?', answer: '⛰️' },
    { question: 'A model that can create new, original content, like images or text, is called a ______ model.', answer: '🎨' },
    { question: "This represents the dropout technique, where random neurons are ignored during training to prevent overfitting. What is it?", answer: '💧' },
    { question: "I represent the gate mechanism in advanced recurrent neural networks (like LSTMs) that controls the flow of information. What am I?", answer: '🚪' },
    { question: 'This precious stone is also the name of a programming language, sometimes called "Ruby on ____".', answer: '💎' },
    { question: "This represents the flow of data arrays (tensors) in Google's popular deep learning framework. What am I?", answer: '🌊' },
    { question: 'I represent the concept of a "naïve" assumption in a specific Bayesian algorithm, where all features are considered independent.', answer: '🏝️' },
    { question: "I represent the step size or learning rate an optimization algorithm takes. What am I?", answer: '👟' },
    { question: "This stone figure can represent the ROC curve (Receiver Operating Characteristic), a graph for visualizing a classifier's performance.", answer: '🗿' }
];

const distractorEmojis = ['😀', '😂', '😍', '🤔', '😊', '🥳', '🔥', '❤️', '👎', '👋', '🙏', '🚀', '⭐', '🎉', '🍕', '🚗', '🎈', '🎁', '💰', '📌', '🌍', '⏰', '📆', '📞', '🛠️', '📦', '📮', '💯', '🔔', '🚫', '✅', '❌', '❓', '❗'];

// --- Game State Variables ---
let currentQuestionIndex = 0;
let scoreTeam1 = 0;
let scoreTeam2 = 0;
let isAnswered = false;

// --- DOM Elements ---
const introAnimation = document.getElementById('intro-animation');
const gameContainer = document.querySelector('.game-container');
const introVideo = document.getElementById('intro-video');
const questionBox = document.getElementById('question-box');
const questionText = document.getElementById('question-text');
const emojiContainer = document.getElementById('emoji-container');
const scoreTeam1Display = document.getElementById('score-team1');
const scoreTeam2Display = document.getElementById('score-team2');
const awardControls = document.getElementById('award-points-controls');
const gameOverScreen = document.getElementById('game-over');
const finalScoreText = document.getElementById('final-score');
const celebrationOverlay = document.getElementById('celebration-overlay');
const celebrationText = document.getElementById('celebration-text');

// --- Game Functions (These are unchanged) ---
function generateEmojiGrid() {
    emojiContainer.innerHTML = '';
    const answerEmojis = questions.map(q => q.answer);
    const uniqueAnswers = [...new Set(answerEmojis)];
    let allEmojis = [...new Set([...uniqueAnswers, ...distractorEmojis])];
    allEmojis.sort(() => Math.random() - 0.5);
    allEmojis.forEach(emoji => {
        const emojiElement = document.createElement('div');
        emojiElement.classList.add('emoji');
        emojiElement.textContent = emoji;
        emojiElement.addEventListener('click', () => checkAnswer(emoji));
        emojiContainer.appendChild(emojiElement);
    });
}
function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }
    isAnswered = false;
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = `Q ${currentQuestionIndex + 1}: ${currentQuestion.question}`;
    questionBox.className = '';
    awardControls.classList.add('hidden');
    document.querySelectorAll('.emoji').forEach(el => el.classList.remove('disabled'));
}
function checkAnswer(selectedEmoji) {
    if (isAnswered) return;
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (selectedEmoji === correctAnswer) {
        questionBox.classList.add('correct');
        awardControls.classList.remove('hidden');
        isAnswered = true;
        document.querySelectorAll('.emoji').forEach(el => el.classList.add('disabled'));
    } else {
        questionBox.classList.add('incorrect');
        setTimeout(() => { questionBox.classList.remove('incorrect'); }, 1500);
    }
}
function awardPoint(teamNumber) {
    if (teamNumber === 1) {
        scoreTeam1++;
        scoreTeam1Display.textContent = scoreTeam1;
    } else {
        scoreTeam2++;
        scoreTeam2Display.textContent = scoreTeam2;
    }
    triggerCelebration(teamNumber);
    currentQuestionIndex++;
    setTimeout(displayQuestion, 3000);
}
function triggerCelebration(teamNumber) {
    celebrationText.textContent = `POINT TEAM ${teamNumber}!`;
    celebrationText.className = `team${teamNumber}-color`;
    while (celebrationOverlay.firstChild) {
        if (celebrationOverlay.firstChild.id !== 'celebration-text') {
            celebrationOverlay.removeChild(celebrationOverlay.firstChild);
        } else { break; }
    }
    celebrationOverlay.appendChild(celebrationText);
    const confettiCount = 100;
    const colors = ['#007bff', '#dc3545', '#28a745', '#ffc107', '#fd7e14', '#6610f2'];
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        const xEnd = (Math.random() - 0.5) * window.innerWidth * 1.2;
        const yEnd = (Math.random() - 0.5) * window.innerHeight * 1.2;
        const rotateEnd = Math.random() * 540;
        confetti.style.setProperty('--x-end', `${xEnd}px`);
        confetti.style.setProperty('--y-end', `${yEnd}px`);
        confetti.style.setProperty('--rotate-end', `${rotateEnd}deg`);
        celebrationOverlay.appendChild(confetti);
    }
    celebrationOverlay.classList.remove('hidden');
    setTimeout(() => {
        celebrationOverlay.classList.add('hidden');
    }, 2800);
}
function endGame() {
    gameContainer.innerHTML = '';
    gameContainer.appendChild(gameOverScreen);
    gameOverScreen.classList.remove('hidden');
    let winnerMessage = '';
    if (scoreTeam1 > scoreTeam2) { winnerMessage = 'Team 1 Wins!'; } 
    else if (scoreTeam2 > scoreTeam1) { winnerMessage = 'Team 2 Wins!'; }
    else { winnerMessage = "It's a Tie!"; }
    finalScoreText.textContent = `Final Score: Team 1 (${scoreTeam1}) - Team 2 (${scoreTeam2}). ${winnerMessage}`;
}

// --- Animation Control and Game Initialization ---
function startIntroAnimation() {
    const scenes = [
        document.getElementById('scene1'),
        document.getElementById('scene-video'),
        document.getElementById('scene2'),
        document.getElementById('scene3'),
        document.getElementById('scene4')
    ];
    const durations = [8000, 8000, 8000, 26000, 10000];
    let currentSceneIndex = 0;

    function showNextScene() {
        // Hide previous scene
        if (currentSceneIndex > 0) {
            scenes[currentSceneIndex - 1].classList.remove('active');
        }

        // Show current scene and handle logic
        if (currentSceneIndex < scenes.length) {
            const currentScene = scenes[currentSceneIndex];
            currentScene.classList.add('active');

            if (currentScene.id === 'scene-video') {
                introVideo.play().catch(e => console.error("Video play failed but continuing sequence.", e));
            }
            
            setTimeout(showNextScene, durations[currentSceneIndex]);
            currentSceneIndex++;
        } else {
            // End of intro, transition to game
            introAnimation.style.opacity = '0';
            setTimeout(() => {
                introAnimation.classList.add('hidden');
                gameContainer.classList.remove('hidden');
                generateEmojiGrid();
                displayQuestion();
            }, 500);
        }
    }

    showNextScene();
}

// Use window.onload to ensure everything is fully loaded before starting
window.onload = () => {
    startIntroAnimation();
};