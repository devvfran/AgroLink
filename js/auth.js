/**
 * AgroLink - Auth Page JavaScript
 */
document.addEventListener('DOMContentLoaded', () => {
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    function showLogin() {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    }

    function showRegister() {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        registerForm.style.display = 'block';
        loginForm.style.display = 'none';
    }

    tabLogin.addEventListener('click', showLogin);
    tabRegister.addEventListener('click', showRegister);

    // Check URL hash
    if (window.location.hash === '#register') {
        showRegister();
    }

    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate login
        const btn = loginForm.querySelector('.auth-submit');
        btn.textContent = 'Ingresando...';
        btn.disabled = true;
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 800);
    });

    // Register form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = registerForm.querySelector('.auth-submit');
        btn.textContent = 'Creando cuenta...';
        btn.disabled = true;
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 800);
    });
});
