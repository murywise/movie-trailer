# Movie Explorer

A hand-crafted React application for discovering and exploring movies using the Open Movie Database API.

## Features

- Search thousands of movies from the OMDb database
- Browse curated collections of popular, now playing, and top-rated movies
- Secure user authentication with Firebase (Email/Password & Google Sign-In)
- Custom hand-written styling with light and dark mode
- Responsive design that works beautifully on any device
- Add movies to your personal list (authenticated users)

## Design Philosophy

The Movie Explorer app features a unique hand-written aesthetic, purposefully moving away from generic framework-based designs. We've crafted a custom styling approach that gives the application a more personalized, artisanal feel.

### Key Design Elements

- **Hand-drawn borders and shapes:** Irregular, organic styling
- **Carefully selected typography:** Blending readability with personality
- **Paper-like textures:** Creating depth and tactile feel
- **Custom animations:** Subtle, thoughtful interactions
- **Consistent color palette:** Balanced across light and dark modes

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/movie-explorer.git
cd movie-explorer
```

2. Install dependencies:
```bash
npm install
# or
yarn
```

3. Create a .env file in the project root with your API keys:
```
REACT_APP_OMDB_API_KEY=your_omdb_api_key
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
```

4. Start the development server:
```bash
npm start
# or
yarn start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
movie-explorer/
├── public/                # Public assets
├── src/                   # Source files
│   ├── components/        # Reusable components
│   ├── context/           # React context providers
│   ├── pages/             # Page components
│   ├── services/          # API and service functions
│   ├── styles/            # CSS styles
│   ├── App.js             # Main application component
│   └── index.js           # Entry point
├── .env                   # Environment variables (create this)
├── package.json           # Project dependencies
└── README.md              # Project documentation
```

## Learn More

- [OMDb API Documentation](https://www.omdbapi.com/)
- [React Documentation](https://reactjs.org/)
- [Firebase Documentation](https://firebase.google.com/docs)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
