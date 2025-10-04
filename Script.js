// 🚀 Mastering JavaScript Fundamentals
// Author: Kevin Kiprotich
// Lecturer: Mr. Francis Chepkorir
// Date: October 2025

// ------------------------------------------
// 🎯 PART 1: JavaScript Basics
// ------------------------------------------
let userName = "Kevin";
let userAge = 20;
let isStudent = true;

// Conditional Logic
if (userAge >= 18) {
  console.log(`${userName} is eligible to vote.`);
} else {
  console.log(`${userName} is not eligible to vote.`);
}

// ------------------------------------------
// ❤️ PART 2: Functions
// ------------------------------------------

// Function 1: Greeting user
function greetUser(name) {
  console.log(`Hello, ${name}! Welcome to JavaScript.`);
}

// Function 2: Calculate total with tax
function calculateTotal(price, taxRate) {
  return price + price * taxRate;
}

greetUser(userName);
console.log(`Total Price (with tax): ${calculateTotal(100, 0.16)}`);

// ------------------------------------------
// 🔁 PART 3: Loops
// ------------------------------------------

// For loop example
console.log("For Loop: 1–5");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// While loop example
console.log("While Loop: Countdown 5–1");
let count = 5;
while (count >= 1) {
  console.log(count);
  count--;
}

// ------------------------------------------
// 🌐 PART 4: DOM Manipulation
// ------------------------------------------

// DOM element references
const toggleBtn = document.getElementById("toggle-btn");
const introText = document.getElementById("intro-text");
const addItemBtn = document.getElementById("add-item-btn");
const list = document.getElementById("list");

// 1️⃣ Change text content
toggleBtn.addEventListener("click", () => {
  if (introText.innerText === "Welcome! Click the button below to start learning JavaScript interactivity.") {
    introText.innerText = "🎉 You just interacted with the DOM!";
  } else {
    introText.innerText = "Welcome! Click the button below to start learning JavaScript interactivity.";
  }
});

// 2️⃣ Add new list item dynamically
addItemBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.innerText = `New Item ${list.children.length + 1}`;
  list.appendChild(newItem);
});

// 3️⃣ Change color on hover (with JS)
list.addEventListener("mouseover", (event) => {
  if (event.target.tagName === "LI") {
    event.target.style.backgroundColor = "#cce5ff";
  }
});
list.addEventListener("mouseout", (event) => {
  if (event.target.tagName === "LI") {
    event.target.style.backgroundColor = "#eaf3ff";
  }
});
