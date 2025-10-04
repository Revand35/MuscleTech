import authManager from './auth-manager.js';
import { updateUserProfileUI } from '../core/ui-updater.js';

// Wait for auth to initialize, then handle routing
authManager.waitForAuth().then(() => {
    console.log('[Auth Guard] Auth initialized, checking user state...');
    
    // Set up auth state listener
    authManager.onAuthStateChange((user) => {
        const isAuthPage = authManager.isAuthPage();
        
        console.log('[Auth Guard] Auth state changed:', {
            user: !!user,
            isAuthPage,
            path: window.location.pathname
        });

        if (!user && !isAuthPage) {
            // User is not logged in and trying to access protected page
            console.log('[Auth Guard] User not authenticated, redirecting to login...');
            authManager.redirectToLogin();
            return;
        }

        if (user && isAuthPage) {
            // User is logged in but on auth page, redirect to home
            console.log('[Auth Guard] User already authenticated, redirecting to home...');
            authManager.redirectToHome();
            return;
        }

        // Update UI with current user state
        if (user) {
            try {
                updateUserProfileUI(user);
            } catch (error) {
                console.warn('[Auth Guard] Error updating UI:', error);
            }
        }

        // Dispatch event for other scripts
        document.dispatchEvent(new CustomEvent('user-state-changed', { 
            detail: { user, isAuthenticated: !!user } 
        }));
    });
}).catch(error => {
    console.error('[Auth Guard] Failed to initialize auth:', error);
});