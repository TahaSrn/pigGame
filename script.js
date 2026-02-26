'use strict';

// Main UI elements
const rollDiceBtn = document.querySelector('.btn--roll');
const dicePhoto = document.querySelector('.dice');
const holdBtn = document.querySelector('.btn--hold');
const newGameBtn = document.querySelector('.btn--new');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');

// Game state
let scores, currentScore, activePlayer, playing;

// Reset game state and UI
const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  document.getElementById('score--0').textContent = 0;
  document.getElementById('score--1').textContent = 0;
  document.getElementById('current--0').textContent = 0;
  document.getElementById('current--1').textContent = 0;

  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');

  player0.classList.add('player--active');
  player1.classList.remove('player--active');

  dicePhoto.classList.add('hidden');
};

init();

// Roll dice: add score unless it is 1, then switch player
rollDiceBtn.addEventListener('click', function () {
  if (!playing) return;
  const dice = Math.trunc(Math.random() * 6) + 1;
  changeDicePhoto(dice);
  dicePhoto.classList.remove('hidden');
  if (dice !== 1) {
    currentScore += dice;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
  } else {
    switchPlayer();
  }
});

// Reset round score and toggle active player
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;

  currentScore = 0;

  activePlayer = activePlayer === 0 ? 1 : 0;

  player0.classList.toggle('player--active');
  player1.classList.toggle('player--active');
};

// Update dice image to match rolled value
const changeDicePhoto = function (dice) {
  dicePhoto.src = `dice-${dice}.png`;
};

// Save current score and check for winner
holdBtn.addEventListener('click', function () {
  if (!playing) return;
  scores[activePlayer] += currentScore;

  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];

  if (scores[activePlayer] >= 100) {
    playing = false;

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');

    dicePhoto.classList.add('hidden');
  } else {
    switchPlayer();
  }
});

// Start a new game
newGameBtn.addEventListener('click', init);
