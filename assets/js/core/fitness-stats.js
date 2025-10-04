// fitness-stats.js - Real-time fitness statistics system
import { auth, db } from '../../../config/firebase-init.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { collection, query, where, getDocs, orderBy } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

class FitnessStatsManager {
    constructor() {
        this.currentUser = null;
        this.statsCache = {};
        this.init();
    }

    init() {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                this.currentUser = user;
                this.loadAndUpdateStats();
            }
        });
    }

    async loadAndUpdateStats() {
        if (!this.currentUser) return;

        try {
            // Load workout data
            const workoutStats = await this.getWorkoutStats();
            
            // Update dashboard stats
            this.updateDashboardStats(workoutStats);
            
            // Update profile info
            this.updateProfileInfo();
            
        } catch (error) {
            console.error('Error loading fitness stats:', error);
        }
    }

    async getWorkoutStats() {
        const q = query(
            collection(db, 'workouts'),
            where('userId', '==', this.currentUser.uid),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const workouts = querySnapshot.docs.map(doc => doc.data());

        // Calculate stats
        const totalWorkouts = workouts.length;
        const totalWeight = this.calculateTotalWeight(workouts);
        const caloriesBurned = this.estimateCaloriesBurned(workouts);
        const workoutDays = this.getUniqueWorkoutDays(workouts);
        const currentStreak = this.calculateStreak(workouts);

        return {
            totalWorkouts,
            totalWeight,
            caloriesBurned,
            workoutDays,
            currentStreak,
            recentWorkouts: workouts.slice(0, 5)
        };
    }

    calculateTotalWeight(workouts) {
        let totalWeight = 0;
        
        workouts.forEach(workout => {
            if (workout.exercises) {
                workout.exercises.forEach(exercise => {
                    if (exercise.sets) {
                        exercise.sets.forEach(set => {
                            const weight = parseFloat(set.weight) || 0;
                            const reps = parseInt(set.reps) || 0;
                            totalWeight += weight * reps;
                        });
                    }
                });
            }
        });

        return Math.round(totalWeight);
    }

    estimateCaloriesBurned(workouts) {
        // Simple calorie estimation based on workout duration and type
        let totalCalories = 0;
        
        workouts.forEach(workout => {
            const duration = workout.duration || 0; // in milliseconds
            const minutes = duration / 60000;
            
            // Estimate calories per minute based on workout type
            let caloriesPerMinute = 8; // default for strength training
            
            if (workout.type === 'cardio') {
                caloriesPerMinute = 12;
            } else if (workout.type === 'hiit') {
                caloriesPerMinute = 15;
            }
            
            totalCalories += minutes * caloriesPerMinute;
        });

        return Math.round(totalCalories);
    }

    getUniqueWorkoutDays(workouts) {
        const uniqueDays = new Set();
        
        workouts.forEach(workout => {
            const date = workout.createdAt?.toDate() || new Date();
            const dayKey = date.toDateString();
            uniqueDays.add(dayKey);
        });

        return uniqueDays.size;
    }

    calculateStreak(workouts) {
        if (workouts.length === 0) return 0;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let streak = 0;
        let currentDate = new Date(today);
        
        // Get unique workout dates
        const workoutDates = workouts
            .map(w => {
                const date = w.createdAt?.toDate() || new Date();
                date.setHours(0, 0, 0, 0);
                return date.getTime();
            })
            .filter((date, index, arr) => arr.indexOf(date) === index)
            .sort((a, b) => b - a);

        // Calculate streak
        for (let i = 0; i < workoutDates.length; i++) {
            const workoutDate = new Date(workoutDates[i]);
            const diffDays = Math.floor((currentDate - workoutDate) / (1000 * 60 * 60 * 24));
            
            if (diffDays === 0 || (diffDays === 1 && streak === 0)) {
                streak++;
                currentDate = new Date(workoutDate);
                currentDate.setDate(currentDate.getDate() - 1);
            } else if (diffDays === 1) {
                streak++;
                currentDate = new Date(workoutDate);
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    }

    updateDashboardStats(stats) {
        // Update header stats with animation
        this.animateStatUpdate('workout-days', stats.workoutDays);
        this.animateStatUpdate('total-weight', stats.totalWeight);
        this.animateStatUpdate('calories-burned', stats.caloriesBurned);

        // Update profile stats
        const streakElement = document.getElementById('user-streak');
        if (streakElement) {
            streakElement.textContent = `${stats.currentStreak} hari`;
        }

        // Cache stats for other components
        this.statsCache = stats;
    }

    updateProfileInfo() {
        // Update fitness level based on workout frequency
        const fitnessLevelElement = document.getElementById('user-fitness-level');
        if (fitnessLevelElement && this.statsCache.workoutDays) {
            const level = this.getFitnessLevel(this.statsCache.workoutDays, this.statsCache.totalWorkouts);
            fitnessLevelElement.textContent = `Fitness Level: ${level}`;
        }

        // Update target based on recent activity
        const targetElement = document.getElementById('user-target');
        if (targetElement) {
            const target = this.getRecommendedTarget(this.statsCache);
            targetElement.textContent = target;
        }
    }

    getFitnessLevel(workoutDays, totalWorkouts) {
        if (totalWorkouts === 0) return 'Beginner';
        if (workoutDays < 7) return 'Beginner';
        if (workoutDays < 21) return 'Intermediate';
        if (workoutDays < 50) return 'Advanced';
        return 'Expert';
    }

    getRecommendedTarget(stats) {
        const level = this.getFitnessLevel(stats.workoutDays, stats.totalWorkouts);
        
        const targets = {
            'Beginner': 'Build Consistency',
            'Intermediate': 'Strength Building',
            'Advanced': 'Muscle Growth',
            'Expert': 'Peak Performance'
        };

        return targets[level] || 'Stay Active';
    }

    animateStatUpdate(elementId, newValue) {
        const element = document.querySelector(`[data-stat="${elementId}"]`);
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const increment = Math.ceil((newValue - currentValue) / 20);
        
        if (increment === 0) {
            element.textContent = newValue;
            return;
        }

        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= newValue) || (increment < 0 && current <= newValue)) {
                current = newValue;
                clearInterval(timer);
            }
            element.textContent = current;
        }, 50);
    }

    // Public method to get cached stats
    getStats() {
        return this.statsCache;
    }

    // Public method to refresh stats
    async refreshStats() {
        await this.loadAndUpdateStats();
    }
}

// Initialize fitness stats manager
const fitnessStats = new FitnessStatsManager();

// Export for use in other modules
export { fitnessStats };

// Auto-refresh stats every 5 minutes
setInterval(() => {
    if (auth.currentUser) {
        fitnessStats.refreshStats();
    }
}, 5 * 60 * 1000);
