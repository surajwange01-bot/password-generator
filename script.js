// Dom Elements
const passwordDisplay = document.getElementById('password-display');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');

// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Update length display when slider moves
lengthSlider.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
});

// Generate password function
function generatePassword() {
    let length = parseInt(lengthSlider.value);
    let allowedChars = '';
    let generatedPassword = '';

    if (uppercaseEl.checked) allowedChars += uppercaseChars;
    if (lowercaseEl.checked) allowedChars += lowercaseChars;
    if (numbersEl.checked) allowedChars += numberChars;
    if (symbolsEl.checked) allowedChars += symbolChars;

    // Guard clause if no options are checked
    if (allowedChars === '') {
        passwordDisplay.value = 'Select at least 1 option!';
        return;
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        generatedPassword += allowedChars[randomIndex];
    }

    passwordDisplay.value = generatedPassword;
}

// Copy to clipboard function
function copyToClipboard() {
    const password = passwordDisplay.value;
    if (!password || password === 'Select at least 1 option!') return;

    navigator.clipboard.writeText(password).then(() => {
        const originalIcon = copyBtn.innerText;
        copyBtn.innerText = '✅';
        setTimeout(() => {
            copyBtn.innerText = originalIcon;
        }, 1500);
    });
}

// Event Listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Run once on page load to have an initial password ready
generatePassword();