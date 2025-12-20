# Tic Tac Toe Game

A simple and interactive **Tic Tac Toe game** built using **ReactJS, HTML, CSS, and JavaScript**, powered by **Vite** for fast development.  
The game supports two-player gameplay, editable player names, turn-based logic, and displays move history after each turn.  
Deployed on **Vercel**.

---

## What this app does

This application allows users to:
- Play Tic Tac Toe with a friend
- Edit and customize player names
- Take turns placing moves on the board
- Detect game over conditions (win/draw)
- View a log of player moves displayed below the board after each turn

---

## Features

### Gameplay
- Two-player Tic Tac Toe game
- Turn-based logic (X and O)
- Prevents invalid moves
- Detects winning combinations
- Game-over screen when a player wins or the game ends in a draw with restart feature

### Player Customization
- Editable player names
- Dynamic UI updates based on player input

### Move History
- Logs each move made by players
- Displays moves below the game board
- Helps track turn-by-turn gameplay

### Performance
- Built with **Vite** for fast dev server and builds

### Deployment
- Deployed on **Vercel**

---

## Project Structure

```
Tic-Tac-Toe-Game/
├── dist/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── GameBoard.jsx       # Game board rendering
│   │   ├── GameOver.jsx        # Game over UI
│   │   ├── Log.jsx             # Move history
│   │   └── Player.jsx          # Player name handling
│   ├── App.jsx                 # Main game logic
│   ├── index.css               # Global styles
│   ├── index.jsx               # React entry point
│   └── winning-combination.js  # Game winning logic
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Technologies Used

- ReactJS
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Git & GitHub
- Vercel (Deployment)

---

## Live Demo

Live application:  
https://tic-tac-toe-gameplay-two.vercel.app

---

## How to Run Locally

Clone the repository:
```bash
git clone https://github.com/Jayantpradhan62/Tic-Tac-Toe-Game.git
cd Tic-Tac-Toe-Game
```

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Open in browser:
```
http://localhost:5173
```

---

## Purpose of This Project

This project was built to:
- Practice React component-based architecture
- Implement game logic using state
- Work with conditional rendering
- Manage dynamic user input
- Use Vite for modern frontend development
- Build a deployable frontend project for portfolio/resume use

---

## Possible Future Improvements

- Add score tracking
- Highlight winning cells
- Single-player mode (AI)
- Improved mobile responsiveness

---

## Author

Jayant Pradhan  
GitHub: https://github.com/Jayantpradhan62

---

If you find this project useful, consider starring the repository.
