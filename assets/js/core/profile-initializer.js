
// This script is responsible for initializing the user profile information on any page that includes it.

document.addEventListener('DOMContentLoaded', () => {
    // Function to create a text-based avatar from initials
    const createInitialsAvatar = (displayName) => {
        const initials = (displayName || ' ')
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        
        const avatarContent = document.createElement('div');
        avatarContent.className = 'w-full h-full rounded-full bg-teal-500 flex items-center justify-center text-white font-bold';
        avatarContent.textContent = initials || '👤';
        return avatarContent;
    };

    // Main function to update the UI
    const updateUserUI = (user) => {
        const displayName = user ? (user.displayName || user.email.split('@')[0]) : 'Guest User';
        const photoURL = user ? user.photoURL : null;

        // Find all potential profile elements on the page
        const avatarElements = document.querySelectorAll('#user-avatar, #profile-avatar');
        const nameElements = document.querySelectorAll('#user-name, #profile-name');
        const emailElements = document.querySelectorAll('#profile-email');

        // Update name
        nameElements.forEach(el => {
            if (el) el.textContent = displayName;
        });

        // Update email (if the element exists)
        emailElements.forEach(el => {
            if (el) el.textContent = user ? user.email : 'Please log in';
        });

        // Update avatar
        avatarElements.forEach(container => {
            if (!container) return;
            container.innerHTML = ''; // Clear previous content (like the default emoji)

            if (photoURL) {
                const img = document.createElement('img');
                img.src = photoURL;
                img.alt = 'Profile Picture';
                img.className = 'w-full h-full rounded-full object-cover';
                container.appendChild(img);
            } else {
                container.appendChild(createInitialsAvatar(displayName));
            }
        });
    };

    // Listen for the user state change event dispatched by auth-guard.js
    document.addEventListener('user-state-changed', (event) => {
        updateUserUI(event.detail.user);
    });

    // Also check localStorage immediately on load to reduce flicker
    try {
        const storedUser = JSON.parse(localStorage.getItem('currentUser'));
        if (storedUser) {
            updateUserUI(storedUser);
        }
    } catch (e) {
        console.log('No stored user found or error parsing it.');
    }
});
