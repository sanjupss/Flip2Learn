const cardData = [
  { state: "Andhra Pradesh", capital: "Amaravati" },
  { state: "Assam", capital: "Dispur" },
  { state: "Bihar", capital: "Patna" },
  { state: "Goa", capital: "Panaji" },
  { state: "Gujarat", capital: "Gandhinagar" },
  { state: "Haryana", capital: "Chandigarh" },
  { state: "Himachal Pradesh", capital: "Shimla" },
  { state: "Jharkhand", capital: "Ranchi" },
  { state: "Karnataka", capital: "Bengaluru" },
  { state: "Rajasthan", capital: "Jaipur" },
  { state: "Tamil Nadu", capital: "Chennai" },
  { state: "Telangana", capital: "Hyderabad" },
];

const board = document.getElementById("game-board");
const restartBtn = document.getElementById("restart-btn");
const winMessage = document.getElementById("win-message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

// 🧠 Create Cards
function createCards() {
  const cards = [];

  cardData.forEach(item => {
    cards.push({ text: item.state, match: item.capital });
    cards.push({ text: item.capital, match: item.state });
  });

  // Shuffle
  cards.sort(() => 0.5 - Math.random());

  cards.forEach(cardInfo => {
    const card = document.createElement("div");
    card.classList.add("card");

    // Inner sides
    const front = document.createElement("div");
    front.classList.add("front");

    const back = document.createElement("div");
    back.classList.add("back");
    back.textContent = cardInfo.text;

    card.appendChild(front);
    card.appendChild(back);

    card.dataset.value = cardInfo.text;
    card.dataset.match = cardInfo.match;

    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

// 🎴 Flip logic
function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkForMatch();
}

function checkForMatch() {
  const isMatch =
    firstCard.dataset.match === secondCard.dataset.value ||
    secondCard.dataset.match === firstCard.dataset.value;

  if (isMatch) {
    matchedPairs++;
    disableCards();
    if (matchedPairs === cardData.length) showWinMessage();
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function showWinMessage() {
  winMessage.style.display = "block";
}

restartBtn.addEventListener("click", () => {
  board.innerHTML = "";
  winMessage.style.display = "none";
  matchedPairs = 0;
  createCards();
});

createCards();