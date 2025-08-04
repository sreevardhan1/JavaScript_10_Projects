document.addEventListener("DOMContentLoaded", function () {
    const numberInput = document.getElementById("numberInput");
    const checkButton = document.getElementById("check-btn");
    const resultMsg = document.getElementById("resultMsg");

    checkButton.addEventListener("click", function () {
        const inputValue = numberInput.value.trim();
        const number = parseInt(inputValue);

        if (inputValue === "" || isNaN(number) || number < 1 || !Number.isInteger(Number(inputValue))) {
            resultMsg.textContent = "Please Enter A Valid Positive Integer";
            resultMsg.style.color = "red";
            return;
        }

        if (isPrime(number)) {
            resultMsg.textContent = `${number} is a prime number`;
            resultMsg.style.color = "green";
        } else {
            resultMsg.textContent = `${number} is not a prime number`;
            resultMsg.style.color = "red";
        }

        // Optionally, focus back on input for convenience
        numberInput.focus();
    });

    function isPrime(num) {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;

        for (let i = 5; i * i <= num; i += 6) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
        }
        return true;
    }
});
