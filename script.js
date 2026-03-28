let randomNumber;
let attempts;
let previousGuesses;

const guessInput = document.getElementById("guessInput");
const checkBtn = document.querySelector(".game-area button");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const prevGuessesDisplay = document.getElementById("previous-guesses");
const restartBtn = document.getElementById("restart-btn");

window.initGame = function() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    previousGuesses = [];
    
    guessInput.value = "";
    guessInput.disabled = false;
    checkBtn.disabled = false;
    
    message.textContent = "Kuting... O'yin boshlandi!";
    message.style.color = "#ffd700";
    attemptsDisplay.textContent = attempts;
    prevGuessesDisplay.textContent = "Yo'q";
    
    restartBtn.style.display = "none";
}

window.checkGuess = function() {
    const userGuess = Number(guessInput.value);
    
    if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
        message.textContent = "Iltimos 1 dan 100 gacha raqam kiriting!";
        return;
    }

    attempts++;
    previousGuesses.push(userGuess);
    attemptsDisplay.textContent = attempts;
    prevGuessesDisplay.textContent = previousGuesses.join(", ");
    
    if (userGuess === randomNumber) {
        message.textContent = `Qoyil 🔥 Siz ${attempts} ta urinishda topdingiz!`;
        message.style.color = "#00ff7f";
        endGame();
    } else if (userGuess < randomNumber) {
        message.textContent = "Past 📉 Katta ishonch bilan kattaroq o'ylang!";
        message.style.color = "#ff9966";
    } else {
        message.textContent = "Baland 📈 Biroz pastroq o'ylab ko'ring!";
        message.style.color = "#ff9966";
    }
    
    guessInput.value = "";
    guessInput.focus();
}

function endGame() {
    guessInput.disabled = true;
    checkBtn.disabled = true;
    restartBtn.style.display = "inline-block";
}

guessInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// O'yin boshlanishi
initGame();
