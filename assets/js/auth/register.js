import { auth } from '../../config/firebase-init.js';
import { createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = registerForm.email.value;
    const password = registerForm.password.value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        // Redirect to the login page after successful registration
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    } catch (error) {
        errorMessage.textContent = error.message;
        console.error('Registration error:', error);
    }
});
