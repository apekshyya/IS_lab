"use strict";

function encrypt(text) {
  let topRow = "";
  let bottomRow = "";

  for (let i = 0; i < text.length; i++) {
    if (i % 2 === 0) {
      topRow += text[i];
    } else {
      bottomRow += text[i];
    }
  }

  return topRow + bottomRow;
}

function decrypt(ciphertext) {
  const topLength = Math.ceil(ciphertext.length / 2);
  const topRow = ciphertext.slice(0, topLength);
  const bottomRow = ciphertext.slice(topLength);
  let result = "";

  for (let i = 0; i < topLength; i++) {
    result += topRow[i];
    if (i < bottomRow.length) {
      result += bottomRow[i];
    }
  }

  return result;
}

const form = document.querySelector("form");
const input = document.querySelector("#rail-input");
const output = document.querySelector("#rail-output");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const action = document.querySelector('input[name="rail-action"]:checked').value;
  const text = input.value;
  output.value = action === "encrypt" ? encrypt(text) : decrypt(text);
});
