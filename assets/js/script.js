const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const loadingElement = document.getElementById('loading');

// Fungsi untuk animasi toggle antara Sign In dan Sign Up
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        container.classList.add("active");
    });
}

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        container.classList.remove("active");
    });
}

// Sembunyikan elemen loading saat halaman pertama kali dimuat
if (loadingElement) {
    loadingElement.style.display = 'none';
} else {
    console.error("Element with id 'loading' not found!");
}