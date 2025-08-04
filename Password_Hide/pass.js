// const eyecon = document.getElementById("eyeicon");
// const password = document.getElementById("password");

// console.log("pass.js loaded and running");

// eyecon.onclick = function(){
//     if(password.type === "password"){
//         password.type = "text";
//         eyecon.classList.remove("fa-eye-slash");
//         eyecon.classList.add("fa-eye");
//     }else{
//         password.type = "password";
//         eyecon.classList.remove("fa-eye");
//         eyecon.classList.add("fa-eye-slash");
//     }
// };



const password = document.getElementById("password");
const toggleIcon = document.getElementById("toggleIcon");

toggleIcon.addEventListener("click", () => {
  const isPassword = password.type === "password";
  password.type = isPassword ? "text" : "password";

  toggleIcon.classList.toggle("fa-eye");
  toggleIcon.classList.toggle("fa-eye-slash");
});

toggleIcon.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleIcon.click();
  }
});


