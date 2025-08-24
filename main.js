const dice = document.getElementById("dice");
const playerOne = document.querySelector(".player--0");
const playerTwo = document.querySelector(".player--1");
const rollBtn = document.querySelector(".roll-btn");
const holdBtn = document.querySelector(".hold-btn");
const newGameBtn = document.querySelector(".newgame-btn");

let currentScore = 0;
let scores = [0, 0];
let activePlayer = 0;
let playing = true;

const switchPlayer = function () {
  document.querySelector(`.player--${activePlayer} .score`).textContent = 0;
  currentScore = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove("player--active");
  activePlayer = activePlayer === 0 ? 1 : 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add("player--active");
};

rollBtn.addEventListener("click", function () {
  if (playing) {
    const roll = Math.trunc(Math.random() * 6) + 1;
    dice.style.display = "block";
    dice.src = `dice-${roll}.png`;
    if (roll === 1) {
      switchPlayer();
    } else {
      currentScore += roll;
      document.querySelector(`.player--${activePlayer} .score`).textContent =
        currentScore;
    }
  }
});

holdBtn.addEventListener("click", function () {
  if (playing) {
    scores[activePlayer] += currentScore;
    document.querySelector(`.player--${activePlayer} .number`).textContent =
      scores[activePlayer];
    if (scores[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add("winner");
      dice.style.display = "none";
    } else {
      switchPlayer();
    }
  }
  
});

//// new game
newGameBtn.addEventListener("click", function () {
  scores = [0, 0];
  currentScore = 0;
  playing = true;
  activePlayer = 0;

  playerOne.classList.add("player--active");
  playerTwo.classList.remove("player--active");
  playerOne.classList.remove("winner");
  playerTwo.classList.remove("winner");

  document.querySelectorAll(".number").forEach((el) => (el.textContent = 0));
  document.querySelectorAll(".score").forEach((el) => (el.textContent = 0));
  dice.style.display = "none";
});
