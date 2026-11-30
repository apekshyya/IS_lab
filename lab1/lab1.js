"use strict";

function shiftCharacter(character, key) {
  const code = character.charCodeAt(0);

  if (code >= 65 && code <= 90) {
    return String.fromCharCode((((code - 65 + key) % 26 + 26) % 26) + 65);
  }

  if (code >= 97 && code <= 122) {
    return String.fromCharCode((((code - 97 + key) % 26 + 26) % 26) + 97);
  }

  return character;
}

function transformText(text, key) {
  return Array.from(text, (character) => shiftCharacter(character, key)).join("");
}

const form = document.querySelector("form");
const plaintextInput = document.querySelector("#plaintext");
const output = document.querySelector("#cipher-output");
const decimalKeyOutput = document.querySelector("#decimal-key");
const binaryKeyOutput = document.querySelector("#binary-key");
const roundTripOutput = document.querySelector("#round-trip");
const bitInputs = [...document.querySelectorAll('input[name="bit"]')];

function readKey() {
  return bitInputs.reduce((key, bitInput) => {
    return key + (bitInput.checked ? Number(bitInput.value) : 0);
  }, 0);
}

function updateKeyDisplay() {
  const key = readKey();
  decimalKeyOutput.value = String(key);
  binaryKeyOutput.value = key.toString(2).padStart(8, "0");
}

bitInputs.forEach((bitInput) => {
  bitInput.addEventListener("change", updateKeyDisplay);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = plaintextInput.value;
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const key = readKey();
  const effectiveKey = mode === "encrypt" ? key : -key;
  const transformed = transformText(text, effectiveKey);

  output.value = transformed;

  if (text.length === 0) {
    roundTripOutput.value = "Enter text to run a round-trip check.";
    return;
  }

  const restored = transformText(transformed, -effectiveKey);
  roundTripOutput.value = restored === text
    ? "Passed - original text was restored."
    : "Failed - original text was not restored.";
});

updateKeyDisplay();
