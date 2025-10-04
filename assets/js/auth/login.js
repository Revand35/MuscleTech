import { AuthService } from './auth-service.js';

document.addEventListener('DOMContentLoaded', () => {
    const authService = new AuthService();

    const signUpBtn = document.getElementById('signUpBtn');
    const signInBtn = document.getElementById('signInBtn');
    const googleSignUpBtn = document.getElementById('googleSignUpBtn');
    const googleSignInBtn = document.getElementById('googleSignInBtn');
    const loadingElement = document.getElementById('loading');

    const showLoading = () => loadingElement.style.display = 'block';
    const hideLoading = () => loadingElement.style.display = 'none';

    // Event listener for sign-up
    if (signUpBtn) {
        signUpBtn.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            showLoading();
            
            const name = document.querySelector('.sign-up input[type="text"]').value;
            const email = document.querySelector('.sign-up input[type="email"]').value;
            const password = document.querySelector('.sign-up input[type="password"]').value;

            const [firstName, ...lastName] = name.split(' ');

            const userData = {
                email,
                password,
                firstName: firstName || '',
                lastName: lastName.join(' ') || '',
                profession: '', // Placeholder
                institution: '' // Placeholder
            };

            try {
                await authService.register(userData);
                // Success notification and redirection are handled in authService
            } catch (error) {
                // Error notification is handled in authService
                console.error(error);
            } finally {
                hideLoading();
            }
        });
    }

    // Event listener for sign-in
    if (signInBtn) {
        signInBtn.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            showLoading();

            const email = document.querySelector('.sign-in input[type="email"]').value;
            const password = document.querySelector('.sign-in input[type="password"]').value;

            try {
                await authService.login(email, password);
                // Success notification and redirection are handled in authService
            } catch (error) {
                // Error notification is handled in authService
                console.error(error);
            } finally {
                hideLoading();
            }
        });
    }

    // Event listener for Google Sign-In
    const handleGoogleLogin = async (e) => {
        e.preventDefault();
        showLoading();
        try {
            await authService.loginWithGoogle();
            // Success notification and redirection are handled in authService
        } catch (error) {
            // Error notification is handled in authService
            console.error(error);
        } finally {
            hideLoading();
        }
    };

    if (googleSignUpBtn) {
        googleSignUpBtn.addEventListener('click', handleGoogleLogin);
    }

    if (googleSignInBtn) {
        googleSignInBtn.addEventListener('click', handleGoogleLogin);
    }
});
