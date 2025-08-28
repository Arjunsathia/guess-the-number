'use strict';

//Config
const MAX_SCORE = 20;
const MIN_SCORE = 1;

// State
let secretNumber = Math.floor(Math.random() * 20 + 1);
let score = MAX_SCORE;
let highScore = 0;

// For avoiding repeated queries
const body = document.querySelector('body');
const numberEl = document.querySelector('.number');
const scoreEl = document.querySelector('.score');
const highScoreEl = document.querySelector('.highScore');
const messageEl = document.querySelector('.message');
const guessInput = document.querySelector('.guess');

// Helper to set message
const displayMessage = msg =>
  (document.querySelector('.message').textContent = msg);

// Reset Game
const resetGame = () => {
  score = MAX_SCORE;
  secretNumber = Math.floor(Math.random() * 20 + 1);
  displayMessage('Start Guessing...');
  scoreEl.textContent = score;
  numberEl.textContent = '?';
  guessInput.value = '';
  body.style.backgroundColor = '#222';
  numberEl.style.width = '15rem';
};

// Handle Guess
const checkGuess = () => {
  const guess = Number(guessInput.value);
  if (!guess) {
    displayMessage('⛔️ No Number');
  }
  if (guess === secretNumber) {
    displayMessage('🎉 Correct Number');
    numberEl.textContent = secretNumber;
    body.style.backgroundColor = '#60b347';
    numberEl.style.width = '30rem';
    if (score > highScore) {
      highScore = score;
      highScoreEl.textContent = highScore;
    }
  } else {
    if (score > MIN_SCORE) {
      displayMessage(guess > secretNumber ? '📈 Too High' : '📉 Too Low');
      score--;
      scoreEl.textContent = score;
    } else {
      displayMessage('😞 You lost the game');
      scoreEl.textContent = 0;
    }
  }
};

// EventListener
document.querySelector('.check').addEventListener('click', checkGuess);
document.querySelector('.again').addEventListener('click', resetGame);