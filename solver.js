// Ball Puzzle Solver Algorithm
// This implements the solver algorithm described in the requirements

class BallPuzzleSolver {
    constructor() {
        this.visited = new Set();
        this.answer = [];
        this.solved = false;
    }

    // Check if a combination is solvable
    isSolvable(combination) {
        this.visited.clear();
        this.answer = [];
        this.solved = false;

        const tubes = combination.split(' | ').map(tube => tube.split(''));
        
        // Add empty tubes
        tubes.push([]);
        tubes.push([]);

        this.solver(tubes);
        return this.solved;
    }

    // Main solver function
    solver(grid) {
        const gridString = this.gridToString(grid);
        
        if (this.visited.has(gridString)) {
            return;
        }
        
        this.visited.add(gridString);

        // Check if solved
        if (this.isSorted(grid)) {
            this.solved = true;
            return;
        }

        // Try all possible moves
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid.length; j++) {
                if (i !== j && this.isValidMove(grid, i, j)) {
                    const newGrid = this.makeMove(grid, i, j);
                    this.solver(newGrid);
                    
                    if (this.solved) {
                        return;
                    }
                }
            }
        }
    }

    // Check if the grid is sorted (win condition)
    isSorted(grid) {
        return grid.every(tube => {
            if (tube.length === 0) return true; // Empty tubes are OK
            if (tube.length !== 4) return false; // Must be full
            return tube.every(ball => ball === tube[0]); // All same color
        });
    }

    // Check if a move is valid
    isValidMove(grid, sourceIndex, destIndex) {
        const sourceTube = grid[sourceIndex];
        const destTube = grid[destIndex];

        if (sourceTube.length === 0) return false; // Source is empty
        if (destTube.length >= 4) return false; // Destination is full

        const sourceColor = sourceTube[sourceTube.length - 1];
        const destColor = destTube.length > 0 ? destTube[destTube.length - 1] : null;

        // Can only place on same color or empty tube
        return destColor === null || destColor === sourceColor;
    }

    // Make a move and return new grid
    makeMove(grid, sourceIndex, destIndex) {
        const newGrid = grid.map(tube => [...tube]);
        const ball = newGrid[sourceIndex].pop();
        newGrid[destIndex].push(ball);
        return newGrid;
    }

    // Convert grid to string for visited set
    gridToString(grid) {
        return grid.map(tube => tube.join('')).join('|');
    }

    // Get all valid moves for a grid
    getValidMoves(grid) {
        const moves = [];
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid.length; j++) {
                if (i !== j && this.isValidMove(grid, i, j)) {
                    moves.push([i, j]);
                }
            }
        }
        return moves;
    }

    // Check if a combination has balanced colors (each color appears exactly 4 times)
    hasBalancedColors(combination) {
        const tubes = combination.split(' | ');
        const colorCounts = {w: 0, r: 0, b: 0, g: 0, o: 0, k: 0, p: 0};
        
        tubes.forEach(tube => {
            for (let i = 0; i < tube.length; i++) {
                const color = tube[i];
                if (colorCounts.hasOwnProperty(color)) {
                    colorCounts[color]++;
                }
            }
        });
        
        return Object.values(colorCounts).every(count => count === 4);
    }

    // Quick check for obvious unsolvable cases
    quickCheck(combination) {
        // Must have balanced colors
        if (!this.hasBalancedColors(combination)) {
            return false;
        }

        // Check for impossible patterns
        const tubes = combination.split(' | ');
        
        // If any tube has more than 4 balls, it's invalid
        if (tubes.some(tube => tube.length > 4)) {
            return false;
        }

        return true;
    }

    // Comprehensive check combining quick check and solver
    checkSolvability(combination) {
        // First do quick check
        if (!this.quickCheck(combination)) {
            return false;
        }

        // Then do full solver check
        return this.isSolvable(combination);
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BallPuzzleSolver;
}
