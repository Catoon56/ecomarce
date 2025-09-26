// Authentication functionality
function initAuth() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const userTypeRadios = document.querySelectorAll('input[name="userType"]');

    // Check URL parameters for user type
    const urlParams = new URLSearchParams(window.location.search);
    const userType = urlParams.get('type');

    if (userType) {
        const radio = document.querySelector(`input[name="userType"][value="${userType}"]`);
        if (radio) {
            radio.checked = true;
            updateUserTypeFields(userType);
        }
    }

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;

            // Update tabs
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update forms
            authForms.forEach(form => form.classList.remove('active'));
            document.getElementById(`${tab}Form`).classList.add('active');
        });
    });

    // User type switching
    userTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            updateUserTypeFields(radio.value);
        });
    });

    // Switch to login tab
    document.querySelectorAll('.switch-to-login').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelector('.tab-btn[data-tab="login"]').classList.add('active');

            authForms.forEach(form => form.classList.remove('active'));
            document.getElementById('loginForm').classList.add('active');
        });
    });

    // Form submission
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegistration);
}

function updateUserTypeFields(userType) {
    document.querySelector('.buyer-fields').style.display = userType === 'buyer' ? 'block' : 'none';
    document.querySelector('.seller-fields').style.display = userType === 'seller' ? 'block' : 'none';
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.querySelector('input[name="userType"]:checked').value;

    // Simple validation
    if (!email || !password) {
        showAuthMessage('Please fill in all fields', 'error');
        return;
    }

    // Simulate API call
    showAuthMessage('Signing in...', 'info');

    setTimeout(() => {
        // For demo purposes, always succeed
        showAuthMessage(`Welcome back! Redirecting to ${userType} dashboard...`, 'success');

        // Store user session
        localStorage.setItem('techconnect_user', JSON.stringify({
            type: userType,
            email: email,
            loggedIn: true
        }));

        // Redirect after success
        setTimeout(() => {
            window.location.href = userType === 'seller' ? 'seller-dashboard.html' : 'index.html';
        }, 2000);
    }, 1500);
}

function handleRegistration(e) {
    e.preventDefault();

    const userType = document.querySelector('input[name="userType"]:checked').value;
    let isValid = true;

    // Validate based on user type
    if (userType === 'buyer') {
        const name = document.getElementById('buyerName').value;
        const email = document.getElementById('buyerEmail').value;
        const phone = document.getElementById('buyerPhone').value;
        const password = document.getElementById('buyerPassword').value;
        const confirmPassword = document.getElementById('buyerConfirmPassword').value;

        if (!name || !email || !phone || !password || !confirmPassword) {
            showAuthMessage('Please fill in all fields', 'error');
            isValid = false;
        }

        if (password !== confirmPassword) {
            showAuthMessage('Passwords do not match', 'error');
            isValid = false;
        }

        if (password.length < 6) {
            showAuthMessage('Password must be at least 6 characters', 'error');
            isValid = false;
        }
    } else {
        const storeName = document.getElementById('storeName').value;
        const email = document.getElementById('sellerEmail').value;
        const phone = document.getElementById('sellerPhone').value;
        const location = document.getElementById('storeLocation').value;
        const license = document.getElementById('businessLicense').value;
        const password = document.getElementById('sellerPassword').value;

        if (!storeName || !email || !phone || !location || !license || !password) {
            showAuthMessage('Please fill in all fields', 'error');
            isValid = false;
        }

        if (password.length < 6) {
            showAuthMessage('Password must be at least 6 characters', 'error');
            isValid = false;
        }
    }

    if (!isValid) return;

    // Simulate API call
    showAuthMessage('Creating your account...', 'info');

    setTimeout(() => {
        showAuthMessage('Account created successfully! Redirecting...', 'success');

        // Store user session
        localStorage.setItem('techconnect_user', JSON.stringify({
            type: userType,
            email: userType === 'buyer' ? document.getElementById('buyerEmail').value : document.getElementById('sellerEmail').value,
            loggedIn: true
        }));

        // Redirect after success
        setTimeout(() => {
            window.location.href = userType === 'seller' ? 'seller-dashboard.html' : 'index.html';
        }, 2000);
    }, 2000);
}

function showAuthMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `auth-message ${type}`;
    messageDiv.textContent = message;

    // Add to form
    const activeForm = document.querySelector('.auth-form.active');
    activeForm.insertBefore(messageDiv, activeForm.firstChild);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Initialize auth when DOM is loaded
if (document.querySelector('.auth-page')) {
    document.addEventListener('DOMContentLoaded', initAuth);
}