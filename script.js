const quizData = [
 {
    question: "An opening in a wall, floor, or roof-ceiling construction that is fitted with a fire assembly having the required fire-resistance rating for its location and use.",
    answer: "PROTECTED OPENING"
},
    {
    question: "A label affixed to a building material, component, or device with the authorization of Underwriters' laboratories, Inc. indicating that the product (a) has a rating based on performance tests of such products, (b) is from a production lot found by examination to be made from materials and by processes essentially identical to those of representative products that have been subjected to appropriate fire, electrical hazard, or other tests for safety; and (c) is subject to the reexamination service of UL.",
    answer: "UL LABEL"
    },
    {
    question: "Of or pertaining to a building material or assembly having a fire-resistance rating certified by underwriters Laboratories, Inc or other recognized testing laboratory.",
    answer: "LABELED"
    },
    {
    question: "A door assembly, including all required hardware, anchorage, frames, and sills, having the required fire-resistance rating for its location and use",
    answer: "FIRE DOOR"
    },
    {
    question: "A window assembly, including all required hardware, anchorage, frames, and sills, having the required fire-resistance rating for its location and use",
    answer: "FIRE WINDOW"
    },
    {
    question: "A vent designed to open automatically in the event of Fire in order to remove smoke and heat from a building.",
    answer: "Smoke Vent"
    },
    {
    question: "A damper that closes an air duct automatically in the event of fire to restrict the passage of fire and smoke, required where a duct penetrates a fire wall, fire-rated shaft, or other fire separation.",
    answer: "Fire Damper"
    },
    {
    question: "A link made of a fusible metal. When exposed to the heat of a fire, the link melts and causes a fire door, fire damper, or the like to close.",
    answer: "Fusible Link"
    },
    {
    question: "An electrical system installed in a building to automatically sound an alarm when actuated by a fire-detection system.",
    answer: "Fire Alarm System"
    },
    {
    question: "A system of thermostats or other approved sensors for detecting the presence of fire and automatically signaling an alarm.",
    answer: "Fire-Detection System"
    },
    {
    question: "An electronic fire alarm that is acted by the presence of smoke",
    answer: "Smoke Detector "
    },
    {
    question: " A water pipe extending vertically through a building to supply fire hopes at every floor.",
    answer: "Standpipe"
    },
    {
    question: " A standpipe containing water under pressure and fitted with fire hoses for emergency use by building occupants or fire fighters.",
    answer: "Wet Standpipe"
    },
    {
    question: "A standpipe containing no water and used by the fire department to connect fire hoses to a fire hydrant or pumper truck.",
    answer: "Dry Standpipe"
    },
    {
    question: "A heavy-duty hose for use in fighting fires, connected to a standpipe or fire hydrant.",
    answer: "Fire Hose"
    },
    {
    question: "An upright pipe with one or more nozzles or spouts for drawing water from a main, esp. for fighting fires. Also called a fire hydrant, fireplug.",
    answer: "Hydrant"
    },
    {
    question: "A pump that provides the required water pressure in a standpipe or sprinkler system when the pressure in the system drops below a preselected value",
    answer: "Fire Pump"
    },
    {
    question: "Apparatus for automatically extinguishing fires in a building consisting of a system of pipes in or below the ceilings, connected to a suitable water supply, and supplied with valves or sprinkler heads made to open automatically at a certain temperature",
    answer: "Sprinkler System"
    },
    {
    question: "Of or pertaining to a building or building area that has or is protected by a properly maintained sprinkler system",
    answer: "Sprinklered"
    },
    {
    question: " A nozzle in a sprinkler system for dispersing a stream or spray of water, usually controlled by a fusible that melts at a predetermined temperature",
    answer: "Sprinkler Head"
    },
    {
    question: "A system of devices and equipment that automatically detects a fire and discharges an approved fire-extinguishing agent onto or in the area of a fire.",
    answer: "AUTOMATIC FIRE-EXTINGUISHING SYSTEM"
    },
    {
    question: "A sprinkler system containing water at sufficient pressure to provide an immediate, continuous discharge through sprinkler heads that open automatically in the event of fire",
    answer: "Wet-Pipe System"
    },
    {
    question: "A sprinkler system containing pressurized air that is released when a sprinkler head opens in the event of fire, allowing water to flow through the piping and out the opened nozzle. Dry-pipe systems are used where the piping is subject to freezing",
    answer: "Dry-Pipe System"
    },
    {
        question: " dry-pipe sprinkler system through which water flow is controlled by a valve operated by fire detection devices more sensitive than those in the sprinkler heads. Preaction systems are used when an accidental discharge would damage valuable materials.",
        answer: "Preaction System"
    }
    ,{
        question: "A sprinkler system having sprinkler heads open at all times, through which water flow is controlled by a valve operated by a heat, smoke, or flame-sensing device",
        answer: "Deluge System"
    }
];


let quizOrder = [];
let currentAnswers = [];
let currentQuestion = 0;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createQuiz() {
    // If quizOrder is not set, initialize and shuffle
    if (!quizOrder.length) {
        quizOrder = Array.from({length: quizData.length}, (_, i) => i);
        shuffleArray(quizOrder);
    }
    if (!currentAnswers.length || currentAnswers.length !== quizData.length) {
        currentAnswers = new Array(quizData.length).fill("");
    }
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = '';

    quizOrder.forEach((qIdx, index) => {
        const question = quizData[qIdx];
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-container';
        if (index === 0) questionDiv.classList.add('active');

        questionDiv.innerHTML = `
            <div class="question">${index + 1}. ${question.question}</div>
            <div class="identification-input" style="display:flex;gap:8px;align-items:center;">
                <input type="text" id="input-${index}" data-q="${index}" autocomplete="off" placeholder="Type your answer..." value="${currentAnswers[index] || ''}" oninput="handleInput(${index})" />
                <button type="button" class="send-btn" id="send-${index}" onclick="sendAnswer(${index})" aria-label="Send answer" style="background:none;border:none;cursor:pointer;padding:0 6px;display:flex;align-items:center;">
                  <svg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='none' viewBox='0 0 24 24'><path fill='var(--accent)' d='M2.01 21 23 12 2.01 3 2 10l15 2-15 2z'/></svg>
                </button>
            </div>
            <div class="feedback" id="feedback-${index}" aria-live="polite"></div>
        `;
        quizContainer.appendChild(questionDiv);
    });
    // Restore any previous answers (when resetting or revisiting)
    quizOrder.forEach((qIdx, index) => {
        if (currentAnswers[index] && currentAnswers[index] !== "") {
            const input = document.getElementById(`input-${index}`);
            if (input) input.value = currentAnswers[index];
        }
    });
    // Hide score page if visible
    const scorePage = document.getElementById('scorePage');
    if (scorePage) scorePage.style.display = 'none';
    updateNavigation();
}

// For identification: handle input and update answer
function handleInput(questionIndex) {
    const input = document.getElementById(`input-${questionIndex}`);
    currentAnswers[questionIndex] = input.value;
    // Remove feedback and enable input until send is pressed
    const feedbackEl = document.getElementById(`feedback-${questionIndex}`);
    feedbackEl.textContent = '';
    input.classList.remove('correct', 'wrong');
    updateNavigation();
}

function sendAnswer(questionIndex) {
    const input = document.getElementById(`input-${questionIndex}`);
    const feedbackEl = document.getElementById(`feedback-${questionIndex}`);
    const qIdx = quizOrder[questionIndex];
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = quizData[qIdx].answer.trim().toLowerCase();
        // Accept alternate answer for AUTOMATIC FIRE-EXTINGUISHING SYSTEM 
        let isCorrect = false;
        if (correctAnswer === 'automatic fire-extinguishing system') {
            if (userAnswer === 'automatic fire extinguishing system') {
                isCorrect = true;
            }
        }
        // Accept alternate answers for DRY-PIPE SYSTEM 
        if (correctAnswer === 'dry-pipe system') {
            if (userAnswer === 'dry pipe system') {
                isCorrect = true;
            }
        }
        // Accept alternate answers for WET-PIPE SYSTEM 
        if (correctAnswer === 'wet-pipe system') {
            if (userAnswer === 'wet pipe system') {
                isCorrect = true;
            }
        }
        // Accept alternate answers for FIRE-RESISTANCE RATING
        if (correctAnswer === 'fire-resistance rating') {
            if (userAnswer === 'fire resistance rating') {
                isCorrect = true;
            }
        }
        // Accept alternate answers for FIRE-DETECTION SYSTEM 
        if (correctAnswer === 'fire-detection system') {
            if (userAnswer === 'fire detection system') {
                isCorrect = true;
            }
        }
        // Accept alternate answers for FUEL-CONTRIBUTION RATING 
        if (correctAnswer === 'fuel-contribution rating') {
            if (userAnswer === 'fuel contribution rating') {
                isCorrect = true;
            }
        }
            // Accept alternate answers for SPRAY-ON FIREPROOFING
            if (correctAnswer === 'spray-on fireproofing') {
                if (userAnswer === 'spray on fireproofing' || userAnswer === 'spray on fire proofing') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for SPRAY-ON FIREPROOFING
            if (correctAnswer === 'spray-on fireproofing') {
                if (userAnswer === 'spray on fireproofing' || userAnswer === 'spray on fire proofing') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for FIREPROOFING 
            if (correctAnswer === 'fireproofing') {
                if (userAnswer === 'fire proofing') {
                    isCorrect = true;
                }
            }
    if (userAnswer !== "") {
        input.disabled = true;
            if (userAnswer === correctAnswer || userAnswer.replace(/\s+/g, " ") === correctAnswer.replace(/\s+/g, " ") || isCorrect) {
                feedbackEl.textContent = 'Correct!';
                feedbackEl.style.color = '#2e7d32';
                input.classList.add('correct');
            } else {
                feedbackEl.textContent = `Incorrect. Correct answer: ${quizData[qIdx].answer}`;
                feedbackEl.style.color = '#c62828';
                input.classList.add('wrong');
            }
        setTimeout(() => {
            if (questionIndex < quizData.length - 1) {
                const questions = document.querySelectorAll('.question-container');
                questions[questionIndex].classList.remove('active');
                currentQuestion = questionIndex + 1;
                questions[currentQuestion].classList.add('active');
                updateNavigation();
                // Focus the next input if not already answered
                const nextInput = document.getElementById(`input-${currentQuestion}`);
                if (nextInput && !nextInput.disabled) nextInput.focus();
            }
        }, 500);
    } else {
        feedbackEl.textContent = '';
    }
    updateNavigation();
}

function checkAnswers() {
    let score = 0;
    const questions = document.querySelectorAll('.question-container');

    questions.forEach((question, index) => {
        const input = question.querySelector('input[type="text"]');
        const userAnswer = (input ? input.value.trim().toLowerCase() : "");
        const qIdx = quizOrder[index];
        const correctAnswer = quizData[qIdx].answer.trim().toLowerCase();
            // Accept alternate answer for LIQUID-FILLED COLUMN
            let isCorrect = false;
            if (correctAnswer === 'liquid-filled column') {
                if (userAnswer === 'liquid filled column') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for SMOKE-DEVELOPED RATING
            if (correctAnswer === 'smoke-developed rating') {
                if (userAnswer === 'smoke developed rating') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for FIRE-RATED
            if (correctAnswer === 'fire-rated') {
                if (userAnswer === 'fire rated') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for FIRE-RESISTANCE RATING
            if (correctAnswer === 'fire-resistance rating') {
                if (userAnswer === 'fire resistance rating') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for FLAME-SPREAD RATING
            if (correctAnswer === 'flame-spread rating') {
                if (userAnswer === 'flame spread rating') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for SPRAY-ON FIREPROOFING 
            if (correctAnswer === 'spray-on fireproofing') {
                if (userAnswer === 'spray on fireproofing') {
                    isCorrect = true;
                }
            }
            // Accept alternate answers for FIREPROOFING 
            if (correctAnswer === 'fireproofing') {
                if (userAnswer === 'fire proofing') {
                    isCorrect = true;
                }
            }
        input.disabled = true;
        const feedbackEl = document.getElementById(`feedback-${index}`);
            if (userAnswer === correctAnswer || userAnswer.replace(/\s+/g, " ") === correctAnswer.replace(/\s+/g, " ") || isCorrect) {
                score++;
                feedbackEl.textContent = 'Correct!';
                feedbackEl.style.color = '#2e7d32';
            } else {
                feedbackEl.textContent = `Incorrect. Correct answer: ${quizData[qIdx].answer}`;
                feedbackEl.style.color = '#c62828';
            }
    });

    // Hide all questions
    questions.forEach(q => q.style.display = 'none');

    // Show score page
    let scorePage = document.getElementById('scorePage');
    if (!scorePage) {
        scorePage = document.createElement('div');
        scorePage.id = 'scorePage';
        scorePage.className = 'score-page';
        document.getElementById('quiz').appendChild(scorePage);
    }
    scorePage.style.display = 'flex';

    const percentage = (score / quizData.length) * 100;
    scorePage.style.backgroundColor = percentage >= 70 ? '#c8e6c9' : '#ffcdd2';
    let extraMsg = '';
    if (percentage === 100) {
        extraMsg = 'iloveyoumoree baby koo galing galing talaga';
    } else if (percentage > 80) {
        extraMsg = 'kunti nalang ma perfect mo po yan baby ko';
    } else if (percentage >= 75) {
        extraMsg = 'galing naman ng baby kooo';
    } else if (percentage >= 50) {
        extraMsg = 'kaya mo yan baby';
    }
    scorePage.innerHTML = `<div style="font-weight:700;font-size:1.2rem;margin-bottom:8px;">Your score: ${score}/${quizData.length} (${percentage.toFixed(2)}%)</div>`
        + (extraMsg ? `<div class="encouragement">${extraMsg}</div>` : '')
        + `<button class="retry-btn" onclick="resetQuiz()" style="margin-top:18px;display:inline-block;">Try Again</button>`;

    // Hide navigation
    document.querySelector('.submit-btn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('prevBtn').style.display = 'none';
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        const questions = document.querySelectorAll('.question-container');
        questions[currentQuestion].classList.remove('active');
        currentQuestion++;
        questions[currentQuestion].classList.add('active');
        updateNavigation();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        const questions = document.querySelectorAll('.question-container');
        questions[currentQuestion].classList.remove('active');
        currentQuestion--;
        questions[currentQuestion].classList.add('active');
        updateNavigation();
    }
}


function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.querySelector('.submit-btn');
    const counter = document.getElementById('questionCounter');
    const progress = document.getElementById('progress');

    prevBtn.disabled = currentQuestion === 0;

    // Only show submit button on last question and if answered
    const answered = currentAnswers[currentQuestion] && currentAnswers[currentQuestion].trim() !== "";
    if (currentQuestion === quizData.length - 1) {
        submitBtn.style.display = 'block';
        submitBtn.disabled = !answered;
    } else {
        submitBtn.style.display = 'none';
    }

    counter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    progress.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
    // Hide next button if present
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) nextBtn.style.display = 'none';
    prevBtn.style.display = 'block';
}

function resetQuiz() {
    // Shuffle question order for new try
    quizOrder = Array.from({length: quizData.length}, (_, i) => i);
    shuffleArray(quizOrder);
    currentAnswers = new Array(quizData.length).fill("");
    currentQuestion = 0;
    const quizContainer = document.getElementById('quiz');
    quizContainer.innerHTML = '';
    createQuiz();

    // Hide score page if present
    const scorePage = document.getElementById('scorePage');
    if (scorePage) scorePage.style.display = 'none';

    document.querySelector('.submit-btn').style.display = 'none';
    // Hide all retry buttons except the one on score page
    document.querySelectorAll('.retry-btn').forEach(btn => btn.style.display = 'none');
    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('prevBtn').style.display = 'block';
    updateNavigation();
}

// Initialize the quiz when the page loads
window.onload = function() {
    quizOrder = Array.from({length: quizData.length}, (_, i) => i);
    shuffleArray(quizOrder);
    currentAnswers = new Array(quizData.length).fill("");
    createQuiz();
};
