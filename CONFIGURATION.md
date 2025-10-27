# Configuration Instructions

Before running the application, you need to configure two services: TMDB API and Firebase Authentication.

## 📽️ TMDB API Configuration

### Step 1: Get Your API Key

1. Visit https://www.themoviedb.org/
2. Create a free account (or log in if you have one)
3. Go to your account settings: Click your profile → Settings
4. Navigate to the API section in the left sidebar
5. Click "Request an API Key"
6. Select "Developer" option
7. Accept the terms and fill out the form:
   - Application Name: `Movie Explorer` (or any name)
   - Application URL: `http://localhost:3000` (for development)
   - Application Summary: `Personal movie discovery app`
8. Submit the form
9. Copy your **API Key (v3 auth)**

### Step 2: Add TMDB API Key to Your App

Open `src/services/tmdbService.js` and replace the placeholder:

```javascript
// Change this line:
const API_KEY = 'YOUR_TMDB_API_KEY';

// To your actual key:
const API_KEY = 'your_actual_api_key_here';
```

---

## 🔥 Firebase Configuration

### Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., `movie-explorer`)
4. Click "Continue"
5. Disable Google Analytics (optional for this project)
6. Click "Create project"
7. Wait for the project to be created, then click "Continue"

### Step 2: Enable Authentication

1. In the left sidebar, click **Build** → **Authentication**
2. Click "Get started" button
3. Enable **Email/Password** authentication:
   - Click on "Email/Password" provider
   - Toggle the first switch to **Enable**
   - Click "Save"

4. (Optional) Enable **Google** sign-in:
   - Click on "Google" provider
   - Toggle to **Enable**
   - Select a project support email from the dropdown
   - Click "Save"

### Step 3: Register Your Web App

1. In Firebase Console, click the **gear icon** (Project Settings) in the left sidebar
2. Scroll down to "Your apps" section
3. Click the **web icon** (`</>`) to add a web app
4. Enter an app nickname (e.g., `Movie Explorer Web`)
5. **Do NOT** check "Also set up Firebase Hosting"
6. Click "Register app"

### Step 4: Copy Firebase Configuration

You'll see a `firebaseConfig` object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

### Step 5: Add Firebase Config to Your App

Open `src/firebase.js` and replace the placeholder configuration:

```javascript
// Replace the entire firebaseConfig object with yours:
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-actual-domain.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-actual-bucket.appspot.com",
  messagingSenderId: "YOUR_ACTUAL_SENDER_ID",
  appId: "YOUR_ACTUAL_APP_ID"
};
```

---

## ✅ Verification Checklist

Before running the app, make sure:

- [ ] TMDB API key is added to `src/services/tmdbService.js`
- [ ] Firebase configuration is added to `src/firebase.js`
- [ ] Email/Password authentication is enabled in Firebase Console
- [ ] (Optional) Google sign-in is enabled in Firebase Console
- [ ] All values are properly pasted without extra quotes or spaces

---

## 🚀 Running the Application

Once configured, install dependencies and start the app:

```bash
# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

The application will automatically open in your browser at http://localhost:3000

---

## 🔒 Security Best Practices

### For Development
The current setup with API keys directly in the code is fine for local development.

### For Production

If you plan to deploy this app, use environment variables:

1. Create a `.env` file in the root directory:
```env
REACT_APP_TMDB_API_KEY=your_tmdb_key
REACT_APP_FIREBASE_API_KEY=your_firebase_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

2. Update `src/firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};
```

3. Update `src/services/tmdbService.js`:
```javascript
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
```

4. Add `.env` to `.gitignore` (already done)

---

## 🆘 Troubleshooting

### TMDB API Issues

**Problem**: Movies not loading, API errors in console

**Solutions**:
- Verify API key is correct (no extra spaces)
- Check if API key is active at https://www.themoviedb.org/settings/api
- Wait 5-10 minutes if you just created the key
- Check browser console for specific error messages

### Firebase Authentication Issues

**Problem**: Cannot sign up or log in

**Solutions**:
- Ensure Email/Password is enabled in Firebase Console
- Verify all Firebase config values are correct
- Check that `authDomain` ends with `.firebaseapp.com`
- Look for error messages in browser console

**Problem**: Google Sign-In not working

**Solutions**:
- Make sure Google provider is enabled in Firebase Console
- Verify you selected a support email
- Check browser console for specific errors

### Build/Start Issues

**Problem**: App won't start or shows errors

**Solutions**:
```bash
# Clear and reinstall dependencies
rm -rf node_modules
npm cache clean --force
npm install

# Restart the server
npm start
```

---

## 📚 Additional Resources

- **TMDB API Docs**: https://developers.themoviedb.org/3
- **Firebase Authentication Docs**: https://firebase.google.com/docs/auth
- **React Router Docs**: https://reactrouter.com/
- **Tailwind CSS Docs**: https://tailwindcss.com/docs

---

Need more help? Check the main `README.md` or `SETUP_GUIDE.md` files.
