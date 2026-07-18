export const GRID_SIZE = 20;

export const SPEEDS = {
    EASY: 250,
    MEDIUM: 150,
    HARD: 80
};

// Adjusted obstacle density: Hard mode reduced from 15 to 6
export const OBSTACLE_COUNT = {
    EASY: 0,
    MEDIUM: 0,
    HARD: 6 
};

export const INITIAL_SNAKE = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
];
export const INITIAL_DIRECTION = { x: 1, y: 0 };