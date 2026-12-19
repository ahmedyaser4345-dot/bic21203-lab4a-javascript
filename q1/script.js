"use strict";

// Q1: Interactive Text Changer
// Select the paragraph and button using JavaScript DOM selection methods.
const message = document.getElementById("message");
const changeBtn = document.getElementById("changeBtn");

// Define changeMessage() to replace the paragraph text safely.
function changeMessage() {
  message.textContent = "Hello there!";
}

// Attach the handler to the button with addEventListener().
changeBtn.addEventListener("click", changeMessage);
