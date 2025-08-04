function is_palindrome(str) {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}

function palindromeChecker() {
  const inputText = document.getElementById("inputText");
  const result = document.getElementById("result");

  const value = inputText.value.trim();

  if (value === "") {
    result.innerHTML = "❗ Please enter something to check.";
    result.style.color = "#ff4757";
    result.classList.add("fadeIn");
    return;
  }

  if (is_palindrome(value)) {
    result.innerHTML = `✅ <strong>${value}</strong> is a <span style="color:green;">Palindrome</span>`;
  } else {
    result.innerHTML = `❌ <strong>${value}</strong> is <span style="color:red;">not</span> a Palindrome`;
  }

  result.classList.remove("fadeIn");
  void result.offsetWidth; // Trigger reflow for re-animation
  result.classList.add("fadeIn");

  inputText.value = "";
}

document.getElementById("CheckBtn").addEventListener("click", palindromeChecker);
