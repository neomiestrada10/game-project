const guessInput = document.querySelector("#guessInput");
const guessButton = document.querySelector("#guessButton");
const message = document.querySelector("#message");
const attempts = document.querySelector("#attempts");
const restartButton = document.querySelector("#restartButton");

/* Create secret number */
let secretNum = Math.floor(Math.random() * 20) + 1;

/* Create starting value when user hasn't guessed yet */
let numOfattempts = 0;