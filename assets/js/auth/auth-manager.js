// auth-manager.js - Centralized authentication management
import { auth } from '../../config/firebase-init.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isInitialized = false;
        this.authStateListeners = [];
        this.initPromise = this.initialize();
    }

    async initialize() {
        return new Promise((resolve) => {
            const unsubscribe = onAuthStateChanged(auth, (user) => {
                this.currentUser = user;
                this.isInitialized = true;
                
                // Notify all listeners
                this.authStateListeners.forEach(callback => {
                    try {
                        callback(user);
                    } catch (error) {
                        console.error('Error in auth state listener:', error);
                    }
                });

                // Only resolve once
                if (!this.resolved) {
                    this.resolved = true;
                    resolve(user);
                }
            });

            // Store unsubscribe function
            this.unsubscribeAuth = unsubscribe;
        });
    }

    // Wait for auth to be initialized
    async waitForAuth() {
        if (this.isInitialized) {
            return this.currentUser;
        }
        return await this.initPromise;
    }

    // Add listener for auth state changes
    onAuthStateChange(callback) {
        this.authStateListeners.push(callback);
        
        // If already initialized, call immediately
        if (this.isInitialized) {
            callback(this.currentUser);
        }

        // Return unsubscribe function
        return () => {
            const index = this.authStateListeners.indexOf(callback);
            if (index > -1) {
                this.authStateListeners.splice(index, 1);
            }
        };
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.currentUser;
    }

    // Logout function
    async logout() {
        try {
            await signOut(auth);
            this.currentUser = null;
            
            // Clear any cached data
            localStorage.removeItem('currentUser');
            
            // Redirect to login
            this.redirectToLogin();
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    }

    // Smart redirect to login based on current location
    redirectToLogin() {
        const currentPath = window.location.pathname;
        let loginPath;

        if (currentPath.includes('/pages/')) {
            // From pages subfolder (e.g., /pages/features/profil.html)
            loginPath = '../../auth/login.html';
        } else if (currentPath.includes('/auth/')) {
            // Already in auth folder
            loginPath = 'login.html';
        } else {
            // From root level
            loginPath = 'auth/login.html';
        }

        console.log('[AuthManager] Redirecting to login:', loginPath);
        window.location.href = loginPath;
    }

    // Smart redirect to home based on current location
    redirectToHome() {
        const currentPath = window.location.pathname;
        let homePath;

        if (currentPath.includes('/auth/')) {
            // From auth folder
            homePath = '../index.html';
        } else if (currentPath.includes('/pages/')) {
            // From pages subfolder
            homePath = '../../index.html';
        } else {
            // Already at root level
            homePath = 'index.html';
        }

        console.log('[AuthManager] Redirecting to home:', homePath);
        window.location.href = homePath;
    }

    // Check if current page is auth page
    isAuthPage() {
        const path = window.location.pathname;
        return path.includes('/auth/') || path.endsWith('login.html') || path.endsWith('register.html');
    }

    // Cleanup
    destroy() {
        if (this.unsubscribeAuth) {
            this.unsubscribeAuth();
        }
        this.authStateListeners = [];
    }
}

// Create singleton instance
const authManager = new AuthManager();

// Export singleton
export default authManager;

// Also export class for testing
export { AuthManager };

console.log('✅ AuthManager initialized');
