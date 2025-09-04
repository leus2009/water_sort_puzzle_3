# Ball Puzzle Game

A web-based implementation of the classic water sort puzzle game where you need to sort colored balls into tubes.

## Game Rules

- There are 9 tubes: 2 empty and 7 filled with 4 balls each
- There are balls of 7 different colors: white (w), red (r), blue (b), green (g), orange (o), black (k), purple (p)
- Tap on a tube to select it as the Source Tube
- Tap on another tube to put the ball there (Target tube)
- You can only put a ball onto a ball of the same color
- If the top ball of the Source Tube is the same color as the top ball of the Target tube, the ball moves to the Target tube
- An empty tube can accept any color
- Total number of balls of each color should be 4
- Goal: Sort all balls so each tube contains only one color

## Files

- `admin.html` - Admin console for generating and checking combinations
- `index.html` - Main game interface
- `solver.js` - Sophisticated solver algorithm for checking solvability
- `README.md` - This file

## How to Use

### 1. Admin Console (`admin.html`)

1. Open `admin.html` in a web browser
2. Enter a number in the input field (e.g., 10)
3. Click "Generate" to create random combinations
4. Click "Check" to verify which combinations are solvable
5. Use "Clear" to remove all combinations
6. Click "Go to Game" to start playing

### 2. Game (`index.html`)

1. Open `index.html` in a web browser
2. The game will automatically load a solvable combination
3. Click on a tube to select it (it will highlight in gold)
4. Click on another tube to move the top ball
5. Continue until all balls are sorted by color
6. Use "New Game" to start a new puzzle
7. Use "Test" to try any combination (even unsolvable ones)
8. Use "Admin" to return to the admin console

## Combination Format

Combinations are stored as strings where:
- Each tube is represented by letters (w, r, b, g, o, k, p)
- Letters represent colors from bottom to top
- Tubes are separated by " | "
- Example: "wrpw | prgw | wrpg | orpo | wogr | wrpw | bbrr"

## Solver Algorithm

The solver uses a depth-first search algorithm with state tracking:
1. Represents ball positions as a vector of strings
2. Maintains a visited set to avoid cycles
3. Tries all valid moves recursively
4. Returns true if a solution is found

## Features

- **Combination Generator**: Creates random valid combinations
- **Solvability Checker**: Determines if combinations can be solved
- **Interactive Game**: Click-based interface for playing
- **Move Counter**: Tracks number of moves made
- **Visual Feedback**: Colorful balls and tube highlighting
- **Win Detection**: Automatically detects when puzzle is solved
- **Test Mode**: Allows testing of any combination

## Browser Compatibility

This application works in all modern browsers that support:
- ES6 JavaScript
- CSS Grid and Flexbox
- Local Storage API

## Getting Started

1. Download all files to a directory
2. Open `admin.html` in your web browser
3. Generate some combinations
4. Check their solvability
5. Start playing the game!

Enjoy the puzzle!
