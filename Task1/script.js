// Dynamic Greeting
let greeting = document.getElementById("greeting");
let hour = new Date().getHours();

if (hour < 12) {
  greeting.innerText = "Good Morning 🌅";
} else if (hour < 18) {
  greeting.innerText = "Good Afternoon ☀️";
} else {
  greeting.innerText = "Good Evening 🌙";
}

// Dark Mode Toggle
function toggleMode() {
  document.body.classList.toggle("dark");
}

// Click Counter
let count = 0;

function countClicks() {
  count++;
  document.getElementById("counter").innerText = "Clicks: " + count;
}