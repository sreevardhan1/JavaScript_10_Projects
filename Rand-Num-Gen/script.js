const numberElement = document.getElementById("rand-num");
const generateBtn = document.getElementById('generate-btn');

generateBtn.addEventListener("click",()=>{
    const randomNum = Math.floor(Math.random() * 100) + 1;
    numberElement.textContent = randomNum;


});
