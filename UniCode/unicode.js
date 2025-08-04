function detectChar() {
  const input = document.getElementById("inputType").value.trim();
  const result = document.getElementById("result");

  if (input) {
    if (input.length > 1) {
      result.textContent = "Please enter only one character.";
      return;
    }

    const unicodeVal = input.charCodeAt(0);
    result.textContent = `The Unicode value of "${input}" is ${unicodeVal}`;
  } else {
    result.textContent = "Please enter a character.";
  }
}
