
// Function to create a text-based avatar
function createInitialsAvatar(displayName) {
    const initials = displayName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'w-full h-full rounded-full bg-teal-500 flex items-center justify-center text-white font-bold';
    avatarDiv.textContent = initials || '👤';
    return avatarDiv;
}

// Main function to update all user-related UI elements
export function updateUserProfileUI(user) {
    // Select elements from both index.html and profil.html
    const userAvatars = document.querySelectorAll('#user-avatar, #profile-avatar');
    const userNames = document.querySelectorAll('#user-name, #profile-name');
    const userEmails = document.querySelectorAll('#profile-email'); // Only on profile page

    if (user) {
        // --- Update User Name ---
        const displayName = user.displayName || user.email.split('@')[0];
        userNames.forEach(el => {
            if (el) el.textContent = displayName;
        });

        // --- Update User Email ---
        userEmails.forEach(el => {
            if (el) el.textContent = user.email;
        });

        // --- Update Avatar ---
        userAvatars.forEach(avatarContainer => {
            if (!avatarContainer) return;

            // Clear previous avatar
            avatarContainer.innerHTML = '';

            if (user.photoURL) {
                // If Google photo exists, use it
                const avatarImg = document.createElement('img');
                avatarImg.src = user.photoURL;
                avatarImg.alt = 'Profile Picture';
                avatarImg.className = 'w-full h-full rounded-full object-cover';
                avatarContainer.appendChild(avatarImg);
            } else {
                // Otherwise, create initials avatar
                const initialsAvatar = createInitialsAvatar(displayName);
                avatarContainer.appendChild(initialsAvatar);
            }
        });

    } else {
        // --- Handle Guest User ---
        userNames.forEach(el => {
            if (el) el.textContent = 'Guest User';
        });
        userEmails.forEach(el => {
            if (el) el.textContent = 'Please log in';
        });
        userAvatars.forEach(avatarContainer => {
            if (avatarContainer) {
                avatarContainer.innerHTML = '';
                const guestAvatar = createInitialsAvatar('Guest');
                avatarContainer.appendChild(guestAvatar);
            }
        });
    }
}
