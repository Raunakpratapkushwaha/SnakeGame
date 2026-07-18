import { useState, useRef, useEffect, useCallback } from "react";
import { GRID_SIZE, SPEEDS, OBSTACLE_COUNT, INITIAL_SNAKE, INITIAL_DIRECTION } from "../utils/constants";
import { generateFood, generateObstacles } from "../utils/helpers";
import useKeyboard from "./useKeyboard";

export default function useSnakeGame() {
    const [started, setStarted] = useState(false);
    const [paused, setPaused] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [countdown, setCountdown] = useState(3);
    const [gameWon, setGameWon] = useState(false);
    const [foodsEaten, setFoodsEaten] = useState(0);
    const [timePlayed, setTimePlayed] = useState(0);

    const [difficulty, setDifficulty] = useState("MEDIUM");
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(() => Number(localStorage.getItem("snake-high-score")) || 0);
    const [level, setLevel] = useState(1);
    const [speed, setSpeed] = useState(SPEEDS[difficulty]);

    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState(generateFood(INITIAL_SNAKE));
    
    // Initialize obstacles based on difficulty
    const [obstacles, setObstacles] = useState([]);

    const directionRef = useRef(INITIAL_DIRECTION);
    const animationRef = useRef();
    const lastFrameRef = useRef(0);
    const touchStartRef = useRef({ x: 0, y: 0 });

    // Calibrate environment when difficulty changes before start
    useEffect(() => {
        if (!started) {
            setSpeed(SPEEDS[difficulty]);
            setObstacles(generateObstacles(INITIAL_SNAKE, food, OBSTACLE_COUNT[difficulty]));
        }
    }, [difficulty, started, food]);

    const startGame = useCallback(() => {
        if (started) return;
        setStarted(true);
    }, [started]);

    const togglePause = useCallback(() => {
        if (!started || gameOver || gameWon) return;
        setPaused((prev) => !prev);
    }, [started, gameOver, gameWon]);

    const changeDirection = useCallback((direction) => {
        const current = directionRef.current;
        switch (direction) {
            case "UP": if (current.y !== 1) directionRef.current = { x: 0, y: -1 }; break;
            case "DOWN": if (current.y !== -1) directionRef.current = { x: 0, y: 1 }; break;
            case "LEFT": if (current.x !== 1) directionRef.current = { x: -1, y: 0 }; break;
            case "RIGHT": if (current.x !== -1) directionRef.current = { x: 1, y: 0 }; break;
            default: break;
        }
    }, []);

    const restartGame = useCallback(() => {
        directionRef.current = INITIAL_DIRECTION;
        setSnake(INITIAL_SNAKE);
        
        const newFood = generateFood(INITIAL_SNAKE);
        setFood(newFood);
        
        // Regenerate static walls for the new session
        setObstacles(generateObstacles(INITIAL_SNAKE, newFood, OBSTACLE_COUNT[difficulty]));
        
        setScore(0);
        setLevel(1);
        setSpeed(SPEEDS[difficulty]);
        setPaused(false);
        setGameOver(false);
        setGameWon(false);
        setStarted(false);
        setCountdown(3);
        setFoodsEaten(0);
        setTimePlayed(0);
    }, [difficulty]);

    const moveSnake = useCallback(() => {
        if (!started || paused || gameOver || countdown > 0 || gameWon) return;

        setSnake((previousSnake) => {
            const head = previousSnake[0];
            const direction = directionRef.current;
            const newHead = { x: head.x + direction.x, y: head.y + direction.y };

            // Wall Collision
            if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
                setGameOver(true); return previousSnake;
            }

            // Self Collision
            if (previousSnake.some((s) => s.x === newHead.x && s.y === newHead.y)) {
                setGameOver(true); return previousSnake;
            }

            // Obstacle Collision
            if (obstacles.some((o) => o.x === newHead.x && o.y === newHead.y)) {
                setGameOver(true); return previousSnake;
            }

            const nextSnake = [newHead, ...previousSnake];

            // Food handling
            if (newHead.x === food.x && newHead.y === food.y) {
                const newScore = score + 10;
                setScore(newScore);
                if (newScore > highScore) setHighScore(newScore);

                const nextLevel = Math.floor(newScore / 50) + 1;
                setLevel(nextLevel);
                
                setSpeed(Math.max(40, SPEEDS[difficulty] - (nextLevel - 1) * 10));
                
                // Ensure new food respects current obstacles
                setFood(generateFood(nextSnake, obstacles));
            } else {
                nextSnake.pop();
            }

            return nextSnake;
        });
    }, [started, paused, gameOver, countdown, gameWon, score, highScore, food, difficulty, obstacles]);

    useKeyboard({ changeDirection, togglePause, restartGame, gameOver, gameWon });

    useEffect(() => {
        if (!started || countdown <= 0) return;
        const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [started, countdown]);

    useEffect(() => {
        if (!started || paused || gameOver || gameWon || countdown > 0) return;
        const timer = setInterval(() => setTimePlayed((prev) => prev + 1), 1000);
        return () => clearInterval(timer);
    }, [started, paused, gameOver, gameWon, countdown]);

    useEffect(() => {
        function gameLoop(time) {
            if (time - lastFrameRef.current >= speed) {
                moveSnake();
                lastFrameRef.current = time;
            }
            animationRef.current = requestAnimationFrame(gameLoop);
        }
        animationRef.current = requestAnimationFrame(gameLoop);
        return () => cancelAnimationFrame(animationRef.current);
    }, [moveSnake, speed]);

    useEffect(() => { if (snake.length >= 150) setGameWon(true); }, [snake]);
    useEffect(() => { if (gameWon) setPaused(true); }, [gameWon]);
    useEffect(() => { if (score > 0) setFoodsEaten(Math.floor(score / 10)); }, [score]);
    useEffect(() => { localStorage.setItem("snake-high-score", highScore); }, [highScore]);

    const handleTouchStart = useCallback((event) => {
        const touch = event.touches[0];
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }, []);

    const handleTouchEnd = useCallback((event) => {
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStartRef.current.x;
        const dy = touch.clientY - touchStartRef.current.y;
        if (Math.abs(dx) < 25 && Math.abs(dy) < 25) return;
        if (Math.abs(dx) > Math.abs(dy)) changeDirection(dx > 0 ? "RIGHT" : "LEFT");
        else changeDirection(dy > 0 ? "DOWN" : "UP");
    }, [changeDirection]);

    return {
        started, paused, gameOver, gameWon, countdown, score, 
        highScore, foodsEaten, level, speed, snake, food, timePlayed,
        difficulty, setDifficulty, obstacles,
        startGame, restartGame, togglePause, changeDirection, moveSnake,
        handleTouchStart, handleTouchEnd
    };
}