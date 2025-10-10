



const gameboard = document.querySelector('.Gameboard');
const timerButton = document.querySelector('.timer');
const scoreButton = document.querySelector('.score');
const resetButton = document.querySelector('.reset');

const backImageSrc = ''; 

const frontImages = [
  './pictures/screenshotone.png',
  './pictures/screenshottwo.png',
  './pictures/screenshotthree.png',
  './pictures/screenshotfour.png',
  './pictures/screenshotfive.png',
  './pictures/screenshotsix.png'
];
//Game State Variables

let gameImages = [];
let flippedCards = [];
let matchedCount = 0;
let timeLeft = 60;
let timerInterval = null;

function initGame() {
  flippedCards = [];
  matchedCount = 0;
  timeLeft = 60;
  updateTimerDisplay();
  updateScoreDisplay();

  gameImages = [...frontImages, ...frontImages];
  shuffleArray(gameImages);

  gameboard.innerHTML = '';

  gameImages.forEach((imgSrc, index) => {
    const card = createCard(imgSrc, index);
    gameboard.appendChild(card);
  });

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endGame(false);
    }
  }, 1000);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createCard(imageSrc, index) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.index = index;
  card.dataset.image = imageSrc;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front"></div>
      <div class="card-back">
        <img src="${imageSrc}" alt="Card Front" />
      </div>
    </div>
  `;

  card.addEventListener('click', onCardClick);

  return card;
}

function onCardClick(e) {
  const card = e.currentTarget;

  

  if (card.classList.contains('flipped') || flippedCards.length === 2) return;

  flipCard(card);
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

function flipCard(card) {
  card.classList.add('flipped');
}

function unflipCards() {
  flippedCards.forEach(card => card.classList.remove('flipped'));
  flippedCards = [];
}

function checkForMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.image === card2.dataset.image) {
    matchedCount++;
    flippedCards = [];
    updateScoreDisplay();

    if (matchedCount === frontImages.length) {
      clearInterval(timerInterval);
      setTimeout(() => endGame(true), 300);
    }
  } else {
    setTimeout(() => {
      unflipCards();
    }, 1000);
  }
}

function updateTimerDisplay() {
  timerButton.textContent = `Time Left: ${timeLeft}s`;
}

function updateScoreDisplay() {
  scoreButton.textContent = `Score = ${matchedCount}`;
}

function endGame(won) {
  const message = won
    ? `You won! Time left: ${timeLeft} seconds `
    : `Time's up! You lost `;

  alert(message);
  resetGame();
}

function resetGame() {
  clearInterval(timerInterval);
  initGame();
}

resetButton.addEventListener('click', resetGame);

window.addEventListener('load', initGame);
