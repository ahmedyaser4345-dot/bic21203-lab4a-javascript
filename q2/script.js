"use strict";

// Q2: Smart Number Validator
const userInput = document.getElementById("userInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

function checkInput() {
  const raw = userInput.value.trim();

  // Treat empty or whitespace-only input as invalid.
  if (raw === "") {
    result.textContent = "Please enter a valid number!";
    return;
  }

  // Convert the numeric string to a number; NaN rejects values such as "abc".
  const value = Number(raw);

  if (!Number.isFinite(value)) {
    result.textContent = "Please enter a valid number!";
  } else if (value < 10) {
    result.textContent = "The number is lower than 10";
  } else if (value > 10) {
    result.textContent = "The number is higher than 10";
  } else {
    result.textContent = "The number is equal to 10";
  }
}

// Register the click event using addEventListener().
checkBtn.addEventListener("click", checkInput);

// Convenience: pressing Enter in the input also checks the number.
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkInput();
  }
});
