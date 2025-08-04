// document.addEventListener('DOMContentLoaded', () => {
//     const passwordInput = document.getElementById('password');
//     const generateBtn = document.getElementById('btn');
//     const copyIcon = document.getElementById('copy');
//     const copyStatus = document.getElementById('copy-status');

//     // Characters to use in password
//     const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";

//     // Function to generate random password
//     function generatePassword(length = 8) {
//         let password = '';
//         for (let i = 0; i < length; i++) {
//             const randomIndex = Math.floor(Math.random() * chars.length);
//             password += chars[randomIndex];
//         }
//         return password;
//     }

//     // Generate password on button click
//     generateBtn.addEventListener('click', () => {
//         const newPassword = generatePassword(8);
//         passwordInput.value = newPassword;
//         copyStatus.textContent = ''; // Clear previous copy status
//     });

//     // Copy password to clipboard on icon click
//     copyIcon.addEventListener('click', () => {
//         if (!passwordInput.value) {
//             copyStatus.textContent = 'No password to copy';
//             return;
//         }
//         passwordInput.select();
//         passwordInput.setSelectionRange(0, 99999); // For mobile devices

//         try {
//             const successful = document.execCommand('copy');
//             if (successful) {
//                 copyStatus.textContent = 'Password copied to clipboard!';
//             } else {
//                 copyStatus.textContent = 'Failed to copy password';
//             }
//         } catch (err) {
//             copyStatus.textContent = 'Error copying password';
//         }

//         // Remove selection
//         window.getSelection().removeAllRanges();
//     });

//     // Allow copy icon to be activated by keyboard (Enter or Space)
//     copyIcon.addEventListener('keydown', (e) => {
//         if (e.key === 'Enter' || e.key === ' ') {
//             e.preventDefault();
//             copyIcon.click();
//         }
//     });
// });






document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('password');
  const generateBtn = document.getElementById('btn');
  const copyBtn = document.getElementById('copy');
  const copyStatus = document.getElementById('copy-status');

  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";

  function generatePassword(length = 12) {
    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      password += chars[randomIndex];
    }
    return password;
  }

  generateBtn.addEventListener('click', () => {
    const newPassword = generatePassword(12);
    passwordInput.value = newPassword;
    copyStatus.textContent = '';
  });

  copyBtn.addEventListener('click', () => {
    if (!passwordInput.value) {
      copyStatus.textContent = 'Nothing to copy!';
      return;
    }

    navigator.clipboard.writeText(passwordInput.value).then(() => {
      copyStatus.textContent = 'Copied to clipboard!';
    }).catch(() => {
      copyStatus.textContent = 'Failed to copy!';
    });
  });
});
