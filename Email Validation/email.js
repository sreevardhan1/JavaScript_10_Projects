// let emailId = document.getElementById("email-id");
// let errorMsg = document.getElementById("error-msg");
// let icon = document.getElementById("icon");

// function checker(){
//     icon.style.display = "inline-block";
//     let email = emailId.value.trim();

//     if(email === ""){
//         icon.style.display = "none";
//         errorMsg.style.display = "none";
//         emailId.style.border = "2px solid #d1d3d4";
//     }else if(validateEmail(email)){
//         icon.innerHTML = '<i class="fas fa-check-circle"></i>';
//         icon.style.color = "#28a745"; // green color for valid
//         errorMsg.style.display = "none";
//         emailId.style.border = "2px solid #28a745"; // green border for valid
//     }else{
//         icon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
//         icon.style.color = "#ff2851";
//         errorMsg.style.display = "block";
//         emailId.style.border = "2px solid #ff2851";
//     }
    
// }

// function validateEmail(email){
//     // Improved regex for email validation
//     const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     return re.test(email);
// }



let emailId = document.getElementById('email-id');
let errorMsg = document.getElementById('error-msg');
let icon = document.getElementById('icon');

function checker() {
    let email = emailId.value.trim();

    // Reset to default
    icon.innerHTML = '';
    icon.style.display = 'none';
    errorMsg.style.display = 'none';
    emailId.style.borderColor = '#d1d3d4';

    if (email === '') return;

    icon.style.display = 'inline';

    if (validateEmail(email)) {
        icon.innerHTML = '<i class="fas fa-check-circle" style="color: #28a745;"></i>';
        emailId.style.borderColor = '#28a745';
    } else {
        icon.innerHTML = '<i class="fas fa-exclamation-circle" style="color: #ff2851;"></i>';
        errorMsg.style.display = 'block';
        emailId.style.borderColor = '#ff2851';
    }
}

// Improved regex for validation
function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}
