MovieVerse
Overview

MovieVerse is a movie discovery and tracking web application that allows users to search for movies using the OMDb API, view detailed information, and manage personalized lists such as Favorites and Watch Later. The app features a responsive UI, modal-based movie previews, and persistent storage using the browser’s localStorage.

Key Features
Movie search powered by OMDb API
Detailed movie information displayed in modal popups
Add and manage Favorites list
Add, edit, and delete Watch Later entries
Persistent data storage using localStorage
Responsive UI with themed components
Multi-page structure (Home, Favorites, Watch Later, Profile)
Tech Stack
HTML5
CSS3
JavaScript (Vanilla)
Node.js
Express.js
OMDb API
localStorage
Setup Instructions
1. Clone the repository
git clone https://github.com/your-username/MovieVerse.git
2. Navigate to project folder
cd MovieVerse
3. Install dependencies
npm install
4. Configure API key

Add your OMDb API key inside script.js (or environment file if implemented).

5. Run the server
node server.js
6. Open in browser

Visit:

http://localhost:3000
Project Structure
MovieVerse/
│
├── public/
│   ├── index.html
│   ├── favorites.html
│   ├── watchlater.html
│   ├── profile.html
│   ├── styles.css
│   └── script.js
│
├── server.js
├── package.json
└── README.md
Notes
Ensure OMDb API key is valid before running the project.
Data is stored locally in the browser, so clearing cache will reset saved lists.
Designed for learning full-stack basics and API integration.
