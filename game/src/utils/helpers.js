import { GRID_SIZE } from "./constants";

// Updated to ensure food does not spawn inside a wall
export function generateFood(snake, obstacles = []) {
    while (true) {
        const food = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
        const insideSnake = snake.some((s) => s.x === food.x && s.y === food.y);
        const insideObstacle = obstacles.some((o) => o.x === food.x && o.y === food.y);
        
        if (!insideSnake && !insideObstacle) {
            return food;
        }
    }
}

// New geometric generator for static walls
export function generateObstacles(snake, food, count) {
    const obstacles = [];
    while (obstacles.length < count) {
        const obs = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
        
        const onSnake = snake.some(s => s.x === obs.x && s.y === obs.y);
        const onFood = food.x === obs.x && food.y === obs.y;
        const onObstacle = obstacles.some(o => o.x === obs.x && o.y === obs.y);
        
        // Creates a 5x5 safe zone around the top-left to prevent instant collision on spawn
        const inSafeZone = obs.x < 5 && obs.y < 5; 

        if (!onSnake && !onFood && !onObstacle && !inSafeZone) {
            obstacles.push(obs);
        }
    }
    return obstacles;
}