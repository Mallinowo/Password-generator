const lengthSlider = document.getElementById('lengthSlider');
const lengthInput = document.getElementById('lengthInput');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const passwordDisplay = document.getElementById('password');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}|;:<>?';

lengthSlider.addEventListener('input', function() {
    lengthInput.value = this.value;
});

lengthInput.addEventListener('input', function() {
    lengthSlider.value = this.value;
});

lengthInput.addEventListener('blur', function() {
    let value = parseInt(this.value);
    
    if (isNaN(value) || value < 6) {
        value = 6;
    }
    if (value > 32) {
        value = 32;
    }
    
    this.value = value;
    lengthSlider.value = value;
});

generateBtn.addEventListener('click', generatePassword);

copyBtn.addEventListener('click', function() {
    const password = passwordDisplay.textContent;
    if (password && password !== 'Click "Generate Password"') {
        navigator.clipboard.writeText(password).then(() => {
            copyBtn.textContent = 'Copied';
            copyBtn.classList.add('copied');
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    }
});

function generatePassword() {
    let chars = '';
    let password = '';
    
    if (uppercaseCheck.checked) chars += uppercase;
    if (lowercaseCheck.checked) chars += lowercase;
    if (numbersCheck.checked) chars += numbers;
    if (symbolsCheck.checked) chars += symbols;

    if (chars === '') {
        alert('Pick at least one character type!');
        return;
    }

    const length = lengthSlider.value;
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordDisplay.textContent = password;
    updateStrength(password);
}

function updateStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;

    let percentage = (strength / 7) * 100;
    strengthBar.style.width = percentage + '%';

    strengthBar.className = 'strength-bar';
    strengthText.className = 'strength-text';

    if (strength <= 3) {
        strengthBar.classList.add('weak');
        strengthText.classList.add('weak-text');
        strengthText.textContent = 'Weak';
    } else if (strength <= 5) {
        strengthBar.classList.add('medium');
        strengthText.classList.add('medium-text');
        strengthText.textContent = 'Medium';
    } else {
        strengthBar.classList.add('strong');
        strengthText.classList.add('strong-text');
        strengthText.textContent = 'Strong';
    }
}

generatePassword();