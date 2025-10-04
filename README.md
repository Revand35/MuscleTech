# 💪 MYOSIQ - Fitness Tracker Web App

Aplikasi web pemantauan olahraga dan fitness dengan AI personal trainer yang dibangun menggunakan HTML, CSS, JavaScript vanilla dengan Firebase sebagai backend.

## 🎯 Fitur Utama

### 🔐 Autentikasi
- **Login & Register** dengan Firebase Auth
- **Google Sign-In** untuk kemudahan akses
- **Password Reset** via email
- **Profil otomatis** tersimpan di Firestore setelah registrasi

### 📊 Dashboard
- **Statistik real-time**: hari latihan, total beban, kalori terbakar
- **Progress tracking** dengan visualisasi data
- **Quick actions** untuk memulai workout atau chat AI
- **Recent activity** dan tips dari AI trainer

### 🏋️‍♂️ Workout Tracking
- **Template latihan**: Push Day, Pull Day, Leg Day
- **Custom workout** dengan exercise database lengkap
- **Real-time timer** selama sesi latihan
- **Set, reps, dan weight tracking** untuk setiap exercise
- **Auto-save** ke Firestore secara real-time

### 📈 History & Analytics
- **Workout history** dengan detail lengkap
- **Progress charts** menggunakan Chart.js
- **Weekly statistics** dan trend analysis
- **Filter data** berdasarkan periode waktu

### 🤖 AI Personal Trainer
- **Chat real-time** dengan Gemini AI
- **Personalized recommendations** berdasarkan data workout
- **Quick actions**: program latihan, tips nutrisi, recovery, motivasi
- **Context-aware responses** menggunakan data user dari Firestore
- **Chat history** tersimpan untuk kontinuitas

### 👤 Profile Management
- **Fitness level tracking** berdasarkan aktivitas
- **Target setting** dan progress monitoring
- **Achievement badges** untuk milestone tertentu
- **Personal data** management (nama, umur, berat, tinggi)

## 🏗️ Teknologi

### Frontend
- **HTML5** dengan semantic markup
- **CSS3** dengan Tailwind CSS untuk styling modern
- **JavaScript ES6+** vanilla (tanpa framework besar)
- **Progressive Web App** (PWA) ready

### Backend (Firebase)
- **Firestore** - Real-time database untuk workout data
- **Firebase Auth** - Authentication (Email, Google, Apple ID)
- **Firebase Functions** - Server-side logic (opsional)
- **Firebase Hosting** - Deployment platform

### AI Integration
- **Gemini API** - AI personal trainer dengan natural language processing
- **Context-aware AI** - Menggunakan data workout user untuk personalisasi

## 🔧 Konfigurasi

### Firebase Config
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD_-lAjAqmzvAtLJ-CKrXATspDVx-Vchi4",
  authDomain: "myosig.firebaseapp.com",
  databaseURL: "https://myosig-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "myosig",
  storageBucket: "myosig.appspot.com",
  messagingSenderId: "578128065673",
  appId: "1:578128065673:web:0b2c228ab9801ca0544258",
  measurementId: "G-1F32F4CQRM"
};
```

### Gemini API Key
```javascript
const geminiApiKey = "AIzaSyDWY29ZfkanVou5J9oQ277KiP08ES3Xnoo";
```

## 📱 Struktur Aplikasi

```
MYOSIQ_/
├── index.html                 # Dashboard utama
├── pages/
│   ├── auth/
│   │   ├── login.html         # Halaman login
│   │   └── register.html      # Halaman registrasi
│   └── features/
│       ├── workout.html       # Workout tracking
│       ├── history.html       # Workout history & stats
│       ├── ai-trainer.html    # AI personal trainer chat
│       └── profil.html        # User profile
├── assets/
│   └── js/
│       ├── auth/              # Authentication modules
│       └── core/
│           ├── fitness-stats.js  # Real-time stats system
│           └── gemini-service.js # AI service integration
├── config/
│   ├── firebase-init.js       # Firebase initialization
│   └── config.js              # App configuration
└── manifest.json              # PWA manifest
```

## 🚀 User Flow

1. **Register/Login** → Data user masuk ke Firestore
2. **Dashboard** → Lihat ringkasan progress & AI insights
3. **Start Workout** → Pilih template atau custom workout
4. **Track Exercise** → Input set/reps/weight, auto-save real-time
5. **View History** → Analisis progress dengan charts
6. **Chat AI** → Konsultasi dengan personal trainer
7. **Profile** → Kelola data pribadi & achievements

## ✨ Karakteristik Unggulan

- **⚡ Ringan & Cepat** - Vanilla JS tanpa framework berat
- **🔄 Real-time Sync** - Data tersinkron otomatis dengan Firestore
- **🤖 AI-Centric** - Gemini sebagai personal trainer cerdas
- **📱 Mobile-First** - Responsive design untuk semua device
- **🔒 Secure** - Firebase Auth + Firestore Security Rules
- **📊 Data-Driven** - Analytics dan insights berbasis data
- **🎨 Modern UI/UX** - Clean design dengan Tailwind CSS

## 🔄 Real-time Features

- **Live workout tracking** dengan timer dan auto-save
- **Real-time statistics** update otomatis di dashboard
- **Instant AI responses** dalam chat
- **Live progress charts** dengan animasi smooth
- **Auto-sync** data antar device

## 🎯 Target Pengembangan

- **Community features** - Leaderboard dan sharing progress
- **Advanced analytics** - ML-powered insights
- **Nutrition tracking** - Integrasi dengan database makanan
- **Wearable integration** - Sync dengan fitness trackers
- **Offline mode** - PWA dengan offline capabilities

## 🚀 Deployment

Aplikasi siap di-deploy ke:
- **Firebase Hosting** (recommended)
- **Netlify**
- **Vercel**
- **GitHub Pages**

## 📄 License

MIT License - Bebas digunakan untuk personal dan komersial.

---

**MYOSIQ** - Your AI-Powered Fitness Companion 💪🤖
