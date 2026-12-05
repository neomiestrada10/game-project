const guessInput = document.querySelector("#guessInput");
const guessButton = document.querySelector("#guessButton");
const message = document.querySelector("#message");
const attemptsDisplay = document.querySelector("#attempts");
const restartButton = document.querySelector("#restartButton");

/* Create secret number */
let secretNum = Math.floor(Math.random() * 20) + 1;

/* Create starting value when user hasn't guessed yet */
let numOfattempts = 0;

/* Create guessing function */
function checkGuess() {
    const userGuess = Number(guessInput.value);
    numOfattempts++;
    attemptsDisplay.textContent = numOfattempts;

    if (userGuess === secretNum) {
        message.textContent = "That was the number in my head. Good job!";
    } else if (userGuess > secretNum) {
        message.textContent = "Too high! Try again.";
    } else {
        message.textContent = "Too low! Try again.";
    }
}

/* Event listener for button */
guessButton.addEventListener("click", checkGuess);

/* Create restart function */
function restartGame() {
    secretNum = Math.floor(Math.random() * 20) + 1;
    numOfattempts = 0;

    attemptsDisplay.textContent = numOfattempts;
    message.textContent = "What do you think the number is?";
    guessInput.value = "";
}

restartButton.addEventListener("click", restartGame);