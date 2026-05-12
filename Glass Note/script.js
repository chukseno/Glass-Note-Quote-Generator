// 1. DOM Elements
const greetingEl = document.getElementById('greeting');
const quoteEl = document.getElementById('quote');
const refreshBtn = document.getElementById('refresh-btn');

// 2. Data
const quotes = [
  "Simplicity is the ultimate sophistication.",
  "Design is not just what it looks like. Design is how it works.",
  "Creativity takes courage.",
  "The details are not the details. They make the design.",
  "Less is more.",
  "Good design is obvious. Great design is transparent."
];

// 3. Time-based greeting
function setGreeting() {
  const hour = new Date().getHours();
  let greeting = "Hello!";
  if (hour < 12) greeting = "Good Morning ☀️";
  else if (hour < 18) greeting = "Good Afternoon 🌤️";
  else greeting = "Good Evening 🌙";
  
  greetingEl.textContent = greeting;
}

// 4. Quote generator with fade effect
function showNewQuote() {
  // Fade out
  quoteEl.style.opacity = '0';
  
  setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteEl.textContent = quotes[randomIndex];
    // Fade in
    quoteEl.style.opacity = '1';
  }, 300); // Wait for fade-out to finish
}

// 5. Event Listeners & Init
refreshBtn.addEventListener('click', showNewQuote);

// Run on load
setGreeting();
showNewQuote();
