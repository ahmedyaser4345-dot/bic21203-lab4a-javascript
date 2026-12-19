"use strict";

// Q3: Dynamic Number Generator
const generateBtn = document.getElementById("generateBtn");
const numberList = document.getElementById("numberList");

function generateNumbers() {
  // Clear existing items so repeated clicks never duplicate the list.
  while (numberList.firstChild) {
    numberList.removeChild(numberList.firstChild);
  }

  // Create a numbered list from 1 through 5 using document.createElement().
  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = "The number is " + i;
    numberList.appendChild(li);
  }
}

// Attach the function to the button using addEventListener().
generateBtn.addEventListener("click", generateNumbers);
