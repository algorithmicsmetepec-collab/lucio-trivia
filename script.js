let currentScore = 0;
let askedQuestions = {};
let currentRotation = 0;
let isSpinning = false;

const screens = {
    landing: document.getElementById('landing-screen'),
    categories: document.getElementById('category-screen'),
    question: document.getElementById('question-screen'),
    result: document.getElementById('result-screen'),
    gameOver: document.getElementById('game-over-screen')
};

const categoryColors = {
    "Deportes": "var(--cat-deportes)",
    "Ciencia": "var(--cat-ciencia)",
    "Geografía": "var(--cat-geografia)",
    "Entretenimiento": "var(--cat-entretenimiento)",
    "Arte": "var(--cat-arte)",
    "Historia": "var(--cat-historia)"
};

// Order matching the conic gradient
const categoryWheelOrder = [
    "Deportes", 
    "Ciencia", 
    "Geografía", 
    "Entretenimiento", 
    "Arte", 
    "Historia"
];

let activeCategory = null;
let currentQuestion = null;

const triviaData = {
  "Deportes": [
    {
      "pregunta": "¿Quién ha ganado más Balones de Oro en la historia?",
      "opciones": ["Cristiano Ronaldo", "Lionel Messi", "Pelé", "Diego Maradona"],
      "correcta": "Lionel Messi"
    },
    {
      "pregunta": "¿En qué ciudad se celebraron los Juegos Olímpicos de 2024?",
      "opciones": ["Londres", "Tokio", "París", "Los Ángeles"],
      "correcta": "París"
    },
    {
      "pregunta": "¿Cuántos tiempos tiene un partido de baloncesto de la NBA?",
      "opciones": ["2", "3", "4", "1"],
      "correcta": "4"
    },
    {
      "pregunta": "¿Quién tiene el récord mundial de los 100 metros lisos?",
      "opciones": ["Tyson Gay", "Yohan Blake", "Usain Bolt", "Justin Gatlin"],
      "correcta": "Usain Bolt"
    },
    {
      "pregunta": "¿Qué país ganó el Mundial de Fútbol en 2022?",
      "opciones": ["Francia", "Argentina", "Brasil", "Alemania"],
      "correcta": "Argentina"
    }
  ],
  "Ciencia": [
    {
      "pregunta": "¿Cuál es el planeta más grande del sistema solar?",
      "opciones": ["Marte", "Saturno", "Júpiter", "Neptuno"],
      "correcta": "Júpiter"
    },
    {
      "pregunta": "¿Qué elemento químico tiene el símbolo 'Au'?",
      "opciones": ["Plata", "Oro", "Cobre", "Aluminio"],
      "correcta": "Oro"
    },
    {
      "pregunta": "¿Cuál es el órgano más grande del cuerpo humano?",
      "opciones": ["El corazón", "El hígado", "La piel", "Los pulmones"],
      "correcta": "La piel"
    },
    {
      "pregunta": "¿Cuántos huesos tiene un adulto humano?",
      "opciones": ["206", "250", "198", "215"],
      "correcta": "206"
    },
    {
      "pregunta": "¿Qué fuerza evita que flotemos en el espacio?",
      "opciones": ["Fricción", "Magnetismo", "Gravedad", "Inercia"],
      "correcta": "Gravedad"
    }
  ],
  "Geografía": [
    {
      "pregunta": "¿Cuál es el país más grande del mundo por superficie?",
      "opciones": ["Canadá", "China", "Estados Unidos", "Rusia"],
      "correcta": "Rusia"
    },
    {
      "pregunta": "¿En qué continente se encuentra el desierto del Sahara?",
      "opciones": ["Asia", "África", "América", "Oceanía"],
      "correcta": "África"
    },
    {
      "pregunta": "¿Cuál es el río más largo del mundo?",
      "opciones": ["Amazonas", "Nilo", "Misisipi", "Yantzé"],
      "correcta": "Amazonas"
    },
    {
      "pregunta": "¿Cuál es la capital de Australia?",
      "opciones": ["Sídney", "Melbourne", "Canberra", "Brisbane"],
      "correcta": "Canberra"
    },
    {
      "pregunta": "¿Cuál es el país más poblado del mundo (2024)?",
      "opciones": ["China", "India", "Estados Unidos", "Indonesia"],
      "correcta": "India"
    }
  ],
  "Entretenimiento": [
    {
      "pregunta": "¿Cómo se llama el protagonista de la saga 'Piratas del Caribe'?",
      "opciones": ["Will Turner", "Jack Sparrow", "Héctor Barbossa", "Davy Jones"],
      "correcta": "Jack Sparrow"
    },
    {
      "pregunta": "¿Qué banda británica compuso la canción 'Bohemian Rhapsody'?",
      "opciones": ["The Beatles", "The Rolling Stones", "Queen", "Pink Floyd"],
      "correcta": "Queen"
    },
    {
      "pregunta": "¿Cuál es la película más taquillera de la historia (sin ajustar por inflación)?",
      "opciones": ["Titanic", "Avengers: Endgame", "Avatar", "Star Wars: Episode VII"],
      "correcta": "Avatar"
    },
    {
      "pregunta": "¿Quién es el creador de la red social Facebook?",
      "opciones": ["Elon Musk", "Bill Gates", "Mark Zuckerberg", "Steve Jobs"],
      "correcta": "Mark Zuckerberg"
    },
    {
      "pregunta": "¿En qué serie aparece el personaje 'Walter White'?",
      "opciones": ["Los Soprano", "Breaking Bad", "The Wire", "Mad Men"],
      "correcta": "Breaking Bad"
    }
  ],
  "Arte": [
    {
      "pregunta": "¿Quién pintó 'La última cena'?",
      "opciones": ["Miguel Ángel", "Leonardo da Vinci", "Rafael", "Donatello"],
      "correcta": "Leonardo da Vinci"
    },
    {
      "pregunta": "¿De qué nacionalidad era el pintor Vincent van Gogh?",
      "opciones": ["Francés", "Alemán", "Neerlandés", "Español"],
      "correcta": "Neerlandés"
    },
    {
      "pregunta": "¿Cómo se llama el famoso museo situado en París?",
      "opciones": ["Museo del Prado", "British Museum", "Museo del Louvre", "Metropolitan Museum"],
      "correcta": "Museo del Louvre"
    },
    {
      "pregunta": "¿Quién pintó la famosa obra 'Guernica'?",
      "opciones": ["Salvador Dalí", "Pablo Picasso", "Diego Rivera", "Frida Kahlo"],
      "correcta": "Pablo Picasso"
    },
    {
      "pregunta": "¿En qué ciudad se encuentra la estatua de 'El David'?",
      "opciones": ["Roma", "Florencia", "Venecia", "Milán"],
      "correcta": "Florencia"
    }
  ],
  "Historia": [
    {
      "pregunta": "¿En qué año terminó la Segunda Guerra Mundial?",
      "opciones": ["1918", "1939", "1945", "1950"],
      "correcta": "1945"
    },
    {
      "pregunta": "¿Quién fue el primer presidente de los Estados Unidos?",
      "opciones": ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"],
      "correcta": "George Washington"
    },
    {
      "pregunta": "¿Qué civilización construyó las pirámides de Guiza?",
      "opciones": ["Mayas", "Incas", "Egipcios", "Romanos"],
      "correcta": "Egipcios"
    },
    {
      "pregunta": "¿En qué año ocurrió el descubrimiento de América por Cristóbal Colón?",
      "opciones": ["1492", "1500", "1488", "1512"],
      "correcta": "1492"
    },
    {
      "pregunta": "¿Qué evento inició la Revolución Francesa en 1789?",
      "opciones": ["Ejecución de Luis XVI", "Toma de la Bastilla", "Batalla de Waterloo", "Coronación de Napoleón"],
      "correcta": "Toma de la Bastilla"
    }
  ]
};

// Initialize
async function init() {
    try {
        for (let cat in triviaData) {
            askedQuestions[cat] = [];
        }
        setupEventListeners();
    } catch (e) {
        console.error("Error al iniciar", e);
    }
}

function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function setupEventListeners() {
    document.getElementById('start-btn').addEventListener('click', () => {
        showScreen('categories');
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        if (checkGameOver()) {
            endGame();
        } else {
            showScreen('categories');
        }
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
        currentScore = 0;
        updateScoreDisplays();
        for (let cat in askedQuestions) {
            askedQuestions[cat] = [];
        }
        showScreen('categories');
    });

    document.getElementById('spin-btn').addEventListener('click', spinRoulette);
}

function updateScoreDisplays() {
    document.getElementById('current-score').innerText = currentScore;
    document.getElementById('result-score').innerText = currentScore;
}

function spinRoulette() {
    if (isSpinning) return;
    isSpinning = true;
    
    // Disable button visually
    const spinBtn = document.getElementById('spin-btn');
    spinBtn.style.opacity = '0.5';
    spinBtn.innerText = 'Girando...';

    // Figure out which categories are still available
    const availableCategories = [];
    for (let cat in triviaData) {
        if (askedQuestions[cat].length < triviaData[cat].length) {
            availableCategories.push(cat);
        }
    }

    if (availableCategories.length === 0) {
        endGame();
        return;
    }

    // Pick random category from available
    activeCategory = availableCategories[Math.floor(Math.random() * availableCategories.length)];
    
    // Calculate rotation
    const categoryIndex = categoryWheelOrder.indexOf(activeCategory);
    
    const midPoint = (categoryIndex * 60) + 30;
    const targetAngle = 360 - midPoint;

    // Add extra spins (e.g. 5 full spins)
    const extraSpins = 5 * 360;
    
    const currentModulo = currentRotation % 360;
    let rotationDiff = targetAngle - currentModulo;
    if (rotationDiff < 0) {
        rotationDiff += 360;
    }
    
    const finalRotation = currentRotation + rotationDiff + extraSpins;
    currentRotation = finalRotation;

    const wheel = document.getElementById('roulette-wheel');
    wheel.style.transform = `rotate(${finalRotation}deg)`;

    // Wait for animation to finish (3 seconds)
    setTimeout(() => {
        isSpinning = false;
        spinBtn.style.opacity = '1';
        spinBtn.innerText = 'Girar Ruleta';
        startQuestion(activeCategory);
    }, 3000);
}

function startQuestion(category) {
    const availableIndices = [];
    triviaData[category].forEach((_, index) => {
        if (!askedQuestions[category].includes(index)) {
            availableIndices.push(index);
        }
    });

    if (availableIndices.length === 0) return;

    const randIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    askedQuestions[category].push(randIndex);
    currentQuestion = triviaData[category][randIndex];

    renderQuestionScreen();
    showScreen('question');
}

function renderQuestionScreen() {
    const badge = document.getElementById('current-category-badge');
    badge.innerText = activeCategory;
    badge.style.backgroundColor = categoryColors[activeCategory] || "var(--primary)";
    
    document.getElementById('question-text').innerText = currentQuestion.pregunta;

    const optionsGrid = document.getElementById('options-grid');
    optionsGrid.innerHTML = '';

    currentQuestion.opciones.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.addEventListener('click', () => handleAnswer(opt, btn));
        optionsGrid.appendChild(btn);
    });
}

function handleAnswer(selectedOpt, btnElement) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    const isCorrect = selectedOpt === currentQuestion.correcta;

    if (isCorrect) {
        btnElement.classList.add('correct');
        currentScore += 10;
        setTimeout(() => showResult(true), 1000);
    } else {
        btnElement.classList.add('wrong');
        allBtns.forEach(b => {
            if (b.innerText === currentQuestion.correcta) {
                b.classList.add('correct');
            }
        });
        setTimeout(() => showResult(false), 1500);
    }
    updateScoreDisplays();
}

function showResult(isCorrect) {
    const title = document.getElementById('result-title');
    const msg = document.getElementById('result-message');
    
    if (isCorrect) {
        title.innerText = "¡Correcto!";
        title.style.color = "var(--success)";
        msg.innerText = "¡Has ganado 10 puntos!";
    } else {
        title.innerText = "¡Incorrecto!";
        title.style.color = "var(--danger)";
        msg.innerText = `La respuesta correcta era: ${currentQuestion.correcta}`;
    }

    showScreen('result');
}

function checkGameOver() {
    for (let cat in triviaData) {
        if (askedQuestions[cat].length < triviaData[cat].length) {
            return false;
        }
    }
    return true;
}

function endGame() {
    document.getElementById('final-score').innerText = currentScore;
    showScreen('gameOver');
}

window.onload = init;
