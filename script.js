const quotes = [
  "Believe you can and you're halfway there.",
  "Every moment is a fresh beginning.",
  "Turn your wounds into wisdom.",
  "Dream big and dare to fail.",
  "Stay hungry, stay foolish."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[random];
}
