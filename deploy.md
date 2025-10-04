# 🚀 MYOSIQ Deployment Guide

## Quick Start

### 1. Firebase Hosting (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project directory
firebase init hosting

# Deploy to Firebase
firebase deploy
```

### 2. Local Development

```bash
# Start local server
npx live-server

# Or use Python
python -m http.server 8000

# Or use Node.js
npx http-server
```

### 3. Environment Setup

Pastikan file konfigurasi sudah benar:
- `config/config.js` - Firebase & Gemini API keys
- `firebase.json` - Firebase hosting configuration
- `manifest.json` - PWA configuration

### 4. Testing Checklist

- [ ] Firebase Auth working (login/register)
- [ ] Firestore connection established
- [ ] Gemini AI responding correctly
- [ ] Workout tracking saves data
- [ ] Charts displaying properly
- [ ] Mobile responsive design
- [ ] PWA installable

### 5. Production URLs

- **Firebase**: https://myosig.firebaseapp.com
- **Custom Domain**: https://myosig.com (if configured)

## Security Notes

- API keys are client-side visible (normal for web apps)
- Firestore security rules should be configured
- HTTPS required for PWA features
- CSP headers configured for security

## Performance Optimization

- Lazy loading for charts
- Service worker for caching
- Compressed images and assets
- Minified CSS/JS (optional)

Ready to deploy! 🎉
