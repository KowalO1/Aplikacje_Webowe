const minInput = document.getElementById("minLength");
const maxInput = document.getElementById("maxLength");
const uppercaseCheckbox = document.getElementById("includeUppercase");
const specialCheckbox = document.getElementById("includeSpecial");
const generateBtn = document.getElementById("generateBtn");

const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const specialChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

generateBtn.addEventListener("click", () => {
  const min = parseInt(minInput.value);
  const max = parseInt(maxInput.value);

  // dlugosc hasla
  if (isNaN(min) || isNaN(max) || min < 1 || min > max) {
    alert("Podaj poprawne wartości liczbowe (min <= max).");
    return;
  }

  if (min < 4) {
    alert("Hasło musi mieć conajmniej 4 znaki.");
    return;
  }

  if (max > 1000) {
    alert("Hasło może mieć maksymalnie 1000 znaków.");
    return;
  }

  // cala pula wszystkich wybranych znakow
  let charPool = lowerChars;
  if (uppercaseCheckbox.checked) {
    charPool += upperChars;
  }
  if (specialCheckbox.checked) {
    charPool += specialChars;
  }

  // losowanie dlugosci hasla
  const passwordLength = Math.floor(Math.random() * (max - min + 1)) + min;

  // generowanie hasla
  let password = "";
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    password += charPool[randomIndex];
  }

  alert(`Wygenerowane hasło: ${password}`);
});
