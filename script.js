// Function to generate the password
function generatePassword() {
    const length = document.getElementById('length').value;
    const includeNumbers = document.getElementById('includeNumbers').checked;
    const includeSymbols = document.getElementById('includeSymbols').checked;
    
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    
    let charset = letters;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;
    
    let password = "";
    const values = new Uint32Array(length);
    window.crypto.getRandomValues(values); // Secure random
    
    for (let i = 0; i < length; i++) {
        password += charset[values[i] % charset.length];
    }
    
    document.getElementById('passwordDisplay').value = password;
    updateStrength(password);
}

// Copy to Clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    const password = document.getElementById('passwordDisplay').value;
    if (password) {
        navigator.clipboard.writeText(password);
        alert("Password copied!");
    }
});

// Dark Mode Toggle Logic
document.getElementById('darkModeBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Strength Indicator
function updateStrength(password) {
    const strengthText = document.getElementById('strengthText');
    if (password.length > 12) {
        strengthText.textContent = "Strong";
        strengthText.style.color = "green";
    } else {
        strengthText.textContent = "Medium/Weak";
        strengthText.style.color = "orange";
    }
}