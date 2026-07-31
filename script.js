const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const replayButton = document.getElementById("replayButton");
const questionView = document.getElementById("questionView");
const successView = document.getElementById("successView");
const tease = document.getElementById("tease");
const hearts = document.querySelector(".hearts");

const messages = [
  "Are you sure? 🥺",
  "Think again, oun 😜",
  "That button is shy! 🙈",
  "One more chance... 💗",
  "You can’t catch me 😝"
];

let moves = 0;

function moveNoButton(event) {
  if (event) event.preventDefault();

  const maxX = Math.min(145, window.innerWidth * 0.3);
  const maxY = Math.min(175, window.innerHeight * 0.2);
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;

  noButton.style.transform = `translate(${x}px, ${y}px)`;
  tease.textContent = messages[moves % messages.length];
  moves++;
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("touchstart", moveNoButton, { passive: false });
noButton.addEventListener("click", moveNoButton);

yesButton.addEventListener("click", () => {
  questionView.hidden = true;
  successView.hidden = false;
});

replayButton.addEventListener("click", () => {
  successView.hidden = true;
  questionView.hidden = false;
  noButton.style.transform = "translate(0, 0)";
  tease.textContent = "";
  moves = 0;
});

["💗", "💕", "✨", "💖", "♡", "✨", "💘", "♡"].forEach((icon, index) => {
  const item = document.createElement("span");
  item.className = "float-heart";
  item.textContent = icon;
  item.style.left = `${3 + index * 13}%`;
  item.style.fontSize = `${14 + (index % 3) * 6}px`;
  item.style.animationDuration = `${9 + index * 0.7}s`;
  item.style.animationDelay = `${index * -1.5}s`;
  hearts.appendChild(item);
});
