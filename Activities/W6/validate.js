const form = document.querySelector('#emailForm');
const emailInput = document.querySelector('#emailInput');
const errorMessage = document.querySelector('#errorMessage');
const savedMessage = document.querySelector('#savedMessage');
const clearBtn = document.querySelector('#clearBtn');

function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}
function storageAvailable() {
    try {
        const key = '__test';
        localStorage.setItem(key, key);
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        return false;
    }
}
function showSaved() {
    if (!storageAvailable()) {
        return;
    }
    const saved = JSON.parse(localStorage.getItem('emailInfo') || 'null');
    if (saved) {
        savedMessage.textContent = 'Saved: ' + saved.email + ' (' + saved.savedAt + ')';
    } else {
        savedMessage.textContent = 'Nothing saved yet.';
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('checking:', emailInput.value);

    if (!validateEmail(emailInput.value)) {
        errorMessage.textContent = 'Please enter a valid email address.';
        return;
    }

    errorMessage.textContent = '';
    if (storageAvailable()) {
        const info = {
            email: emailInput.value,
            savedAt: new Date().toLocaleTimeString()
        };
        localStorage.setItem('emailInfo', JSON.stringify(info));
    } else {
        errorMessage.textContent = 'Could not save, but the email looks good.';
    }
    showSaved();
});

clearBtn.addEventListener('click', () => {
    emailInput.value = '';
    errorMessage.textContent = '';
    if (storageAvailable()) {
        localStorage.removeItem('emailInfo');
    }
    showSaved();
});

showSaved();
