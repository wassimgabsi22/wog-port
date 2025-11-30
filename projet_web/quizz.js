// Questions du quizz sur l'IoT
const questions = [
    {
        question: "Que signifie l'acronyme IoT ?",
        answers: [
            "Internet of Things (Internet des Objets)",
            "Internet of Technology",
            "Integrated Online Technology",
            "Internet Operating Technology"
        ],
        correct: 0
    },
    {
        question: "Quel protocole de communication est utilisé pour la transmission longue portée dans l'IoT ?",
        answers: [
            "WiFi",
            "Bluetooth",
            "LoRa",
            "USB"
        ],
        correct: 2
    },
    {
        question: "Qu'est-ce que MQTT ?",
        answers: [
            "Un protocole de communication pour l'IoT",
            "Un microcontrôleur",
            "Un langage de programmation",
            "Un système d'exploitation"
        ],
        correct: 0
    },
    {
        question: "Quel microcontrôleur est couramment utilisé pour les projets IoT avec WiFi intégré ?",
        answers: [
            "Arduino Uno",
            "ESP32",
            "Raspberry Pi",
            "ATmega328"
        ],
        correct: 1
    },
    {
        question: "Quel langage de programmation est principalement utilisé pour programmer Arduino ?",
        answers: [
            "Python",
            "JavaScript",
            "C/C++",
            "Java"
        ],
        correct: 2
    },
    {
        question: "Quelle est la principale caractéristique du protocole LoRa ?",
        answers: [
            "Haute vitesse de transmission",
            "Longue portée et faible consommation",
            "Haute bande passante",
            "Transmission vidéo"
        ],
        correct: 1
    },
    {
        question: "Dans un système IoT, que signifie 'capteur' ?",
        answers: [
            "Un dispositif qui envoie des données",
            "Un dispositif qui mesure une grandeur physique",
            "Un dispositif qui stocke des données",
            "Un dispositif qui affiche des données"
        ],
        correct: 1
    },
    {
        question: "Quel framework est utilisé pour développer des applications mobiles cross-platform ?",
        answers: [
            "React.js",
            "Flutter",
            "Angular",
            "Vue.js"
        ],
        correct: 1
    },
    {
        question: "Qu'est-ce qu'un broker MQTT ?",
        answers: [
            "Un serveur qui gère les messages MQTT",
            "Un capteur IoT",
            "Un protocole de communication",
            "Un microcontrôleur"
        ],
        correct: 0
    },
    {
        question: "Quelle technologie permet de connecter des objets physiques à Internet ?",
        answers: [
            "HTML",
            "CSS",
            "IoT (Internet of Things)",
            "JavaScript"
        ],
        correct: 2
    }
];

// Variables globales
let currentQuestion = 0;
let userAnswers = [];
let quizzStarted = false;

// Initialisation du quizz
function initQuizz() {
    userAnswers = new Array(questions.length).fill(null);
    currentQuestion = 0;
    quizzStarted = true;
    displayQuestion();
    updateProgress();
    updateControls();
}

// Afficher la question actuelle
function displayQuestion() {
    const quizzContent = document.getElementById('quizzContent');
    const question = questions[currentQuestion];
    
    let html = `
        <div class="question-container">
            <div class="question-number">Question ${currentQuestion + 1} sur ${questions.length}</div>
            <div class="question-text">${question.question}</div>
            <ul class="answers-list">
    `;
    
    question.answers.forEach((answer, index) => {
        const isSelected = userAnswers[currentQuestion] === index;
        html += `
            <li class="answer-item">
                <button class="answer-btn ${isSelected ? 'selected' : ''}" 
                        onclick="selectAnswer(${index})">
                    ${answer}
                </button>
            </li>
        `;
    });
    
    html += `
            </ul>
        </div>
    `;
    
    quizzContent.innerHTML = html;
}

// Sélectionner une réponse
function selectAnswer(answerIndex) {
    userAnswers[currentQuestion] = answerIndex;
    displayQuestion();
    updateControls();
}

// Question précédente
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
        updateProgress();
        updateControls();
    }
}

// Question suivante
function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
        updateProgress();
        updateControls();
    }
}

// Mettre à jour la barre de progression
function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// Mettre à jour les contrôles
function updateControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const quizzControls = document.getElementById('quizzControls');
    
    prevBtn.style.display = currentQuestion === 0 ? 'none' : 'inline-block';
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
    
    quizzControls.style.display = 'block';
}

// Soumettre le quizz
function submitQuizz() {
    // Vérifier que toutes les questions ont été répondues
    const unanswered = userAnswers.filter(answer => answer === null).length;
    
    if (unanswered > 0) {
        if (confirm(`Vous avez ${unanswered} question(s) sans réponse. Voulez-vous continuer quand même ?`)) {
            showResults();
        }
    } else {
        showResults();
    }
}

// Afficher les résultats
function showResults() {
    let score = 0;
    const totalQuestions = questions.length;
    
    // Calculer le score
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    // Afficher les résultats
    const quizzContent = document.getElementById('quizzContent');
    const quizzControls = document.getElementById('quizzControls');
    const quizzResults = document.getElementById('quizzResults');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const scoreMessage = document.getElementById('scoreMessage');
    
    // Masquer le contenu du quizz
    quizzContent.style.display = 'none';
    quizzControls.style.display = 'none';
    
    // Afficher les résultats
    quizzResults.style.display = 'block';
    scoreDisplay.textContent = `${score} / ${totalQuestions}`;
    
    // Message selon le score
    const percentage = (score / totalQuestions) * 100;
            if (percentage >= 90) {
        scoreMessage.textContent = "Excellent ! Vous maîtrisez parfaitement l'Internet des Objets ! 🎉";
    } else if (percentage >= 70) {
        scoreMessage.textContent = "Très bien ! Vous avez de bonnes connaissances en IoT ! 👍";
    } else if (percentage >= 50) {
        scoreMessage.textContent = "Pas mal ! Continuez à apprendre pour améliorer vos connaissances en IoT. 📚";
    } else {
        scoreMessage.textContent = "Il y a encore du travail à faire, mais ne vous découragez pas ! L'IoT est un domaine passionnant ! 💪";
    }
    
    // Afficher les réponses correctes/incorrectes
    let resultsHTML = '<div style="margin-top: 2rem; text-align: left;">';
    resultsHTML += '<h3 style="margin-bottom: 1rem;">Détail des réponses :</h3>';
    
    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        const answerClass = isCorrect ? 'correct' : 'incorrect';
        
        resultsHTML += `
            <div style="margin-bottom: 1.5rem; padding: 1rem; background: #f5f5f5; border-radius: 5px;">
                <p style="font-weight: 600; margin-bottom: 0.5rem;">Question ${index + 1}: ${question.question}</p>
                <p style="margin-bottom: 0.5rem;">
                    <strong>Votre réponse:</strong> 
                    <span class="${answerClass}" style="padding: 0.25rem 0.5rem; border-radius: 3px; color: white; background: ${isCorrect ? '#50c878' : '#ff6b6b'};">
                        ${userAnswer !== null ? question.answers[userAnswer] : 'Non répondue'}
                    </span>
                </p>
                ${!isCorrect ? `<p><strong>Réponse correcte:</strong> <span style="color: #50c878; font-weight: 600;">${question.answers[question.correct]}</span></p>` : ''}
            </div>
        `;
    });
    
    resultsHTML += '</div>';
    scoreMessage.insertAdjacentHTML('afterend', resultsHTML);
}

// Redémarrer le quizz
function restartQuizz() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    quizzStarted = false;
    
    document.getElementById('quizzContent').style.display = 'block';
    document.getElementById('quizzControls').style.display = 'block';
    document.getElementById('quizzResults').style.display = 'none';
    
    initQuizz();
}

// Initialiser le quizz au chargement de la page
window.addEventListener('DOMContentLoaded', function() {
    initQuizz();
});

