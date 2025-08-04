let count = 0;

const varynum = document.querySelector("#var-num");
const btns = document.querySelectorAll(".btn");

btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const eleId = e.currentTarget.id;

    if (eleId === "decrease") {
      count--;
    } else if (eleId === "reset") {
      count = 0;
    } else if (eleId === "increase") {
      count++;
    }

    varynum.textContent = count;

    // Color update
    varynum.className = ""; // Remove all color classes
    if (count > 0) {
      varynum.classList.add("positive");
    } else if (count < 0) {
      varynum.classList.add("negative");
    } else {
      varynum.classList.add("neutral");
    }
  });
});
