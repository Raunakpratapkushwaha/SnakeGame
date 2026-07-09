import { useEffect } from "react";

export default function useKeyboard({ changeDirection, togglePause, restartGame, gameOver, gameWon }) {
    useEffect(() => {
        function handleKeyDown(event) {
            switch (event.key) {
                case "ArrowUp":
                case "w":
                case "W":
                    changeDirection("UP");
                    break;
                case "ArrowDown":
                case "s":
                case "S":
                    changeDirection("DOWN");
                    break;
                case "ArrowLeft":
                case "a":
                case "A":
                    changeDirection("LEFT");
                    break;
                case "ArrowRight":
                case "d":
                case "D":
                    changeDirection("RIGHT");
                    break;
                case " ":
                    event.preventDefault();
                    togglePause();
                    break;
                case "Enter":
                    if (gameOver || gameWon) restartGame();
                    break;
                default:
                    break;
            }
        }
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [changeDirection, togglePause, restartGame, gameOver, gameWon]);
}