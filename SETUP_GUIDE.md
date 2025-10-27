# Quick Setup Guide

Follow these steps to get Movie Explorer running on your local machine.

## Step 1: Get TMDB API Key

1. Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Sign up for a free account
3. Navigate to Settings → API
4. Request an API key (choose "Developer" option)
5. Fill out the form (you can use test/personal project info)
6. Copy your API Key (v3 auth)

## Step 2: Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "movie-explorer")
4. Disable Google Analytics (optional) and create the project

### Enable Authentication

1. In your Firebase project, go to **Build → Authentication**
2. Click "Get started"
3. Enable **Email/Password**:
   - Click on "Email/Password"
   - Enable the first toggle
   - Click "Save"
4. Enable **Google** (optional):
   - Click on "Google"
   - Enable it
   - Select a support email
   - Click "Save"

### Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register your app with a nickname (e.g., "Movie Explorer Web")
5. Copy the `firebaseConfig` object

## Step 3: Configure Your Application

### Option 1: Direct Configuration (Quick Start)

1. Open `src/firebase.js`
2. Replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "paste-your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

3. Open `src/services/tmdbService.js`
4. Replace the API_KEY:

```javascript
const API_KEY = 'paste-your-tmdb-api-key';
```

### Option 2: Environment Variables (Recommended for Production)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your keys:
   ```env
   REACT_APP_TMDB_API_KEY=your_actual_tmdb_key
   REACT_APP_FIREBASE_API_KEY=your_actual_firebase_key
   # ... rest of Firebase config
   ```

3. Update `src/firebase.js` to use environment variables:
   ```javascript
   const firebaseConfig = {
     apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
     authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
     // ... etc
   };
   ```

4. Update `src/services/tmdbService.js`:
   ```javascript
   const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
   ```

## Step 4: Install and Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. The app should open automatically at [http://localhost:3000](http://localhost:3000)

## Verification

### Test TMDB API
- The home page should show popular movies
- Try searching for a movie (e.g., "Inception")

### Test Firebase Authentication
- Click "Sign Up" and create an account with email/password
- Try logging out and logging back in
- Optionally test Google Sign-In

## Common Issues

### TMDB API not working
- ✅ Check that your API key is correctly pasted
- ✅ Verify the key is active in your TMDB account
- ✅ Wait a few minutes if you just created the key
- ✅ Check browser console for specific error messages

### Firebase Authentication not working
- ✅ Ensure Authentication is enabled in Firebase Console
- ✅ Double-check all Firebase config values
- ✅ Make sure Email/Password provider is enabled
- ✅ For Google Sign-In, ensure it's configured with support email

### App won't start
- ✅ Run `npm install` to ensure all dependencies are installed
- ✅ Check for port conflicts (default is 3000)
- ✅ Clear cache: `npm cache clean --force`
- ✅ Delete node_modules and reinstall: `rm -rf node_modules && npm install`

## Next Steps

Once everything is working:

1. Explore the different movie categories (Popular, Now Playing, Top Rated)
2. Try the search functionality
3. Create an account and test the Add Movie feature
4. Toggle between light and dark themes
5. Test the responsive design on different screen sizes

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments in each file
- Firebase Docs: https://firebase.google.com/docs
- TMDB API Docs: https://developers.themoviedb.org/3

Enjoy exploring movies! 🎬
