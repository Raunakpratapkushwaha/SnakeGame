import React, { useEffect } from "react";
import useSnakeGame from "./hooks/useSnakeGame";
import GameBoard from "./components/GameBoard";
import HUD from "./components/HUD";
import StartScreen from "./components/StartScreen";
import GameOver from "./components/GameOver";
import PauseOverlay from "./components/PauseOverlay";

export default function App() {
    const game = useSnakeGame();

    // Prevent default browser scrolling so mobile swipe gestures function flawlessly
    useEffect(() => {
        document.body.style.overflow = "hidden";
        document.body.style.backgroundColor = "#0f0f0f";
        document.body.style.margin = "0";
    }, []);

    return (
        <div 
            style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100vh',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                position: 'relative' // Critical for the absolute positioning of the UI overlays
            }}
            onTouchStart={game.handleTouchStart}
            onTouchEnd={game.handleTouchEnd}
        >
            {/* Conditional UI Overlays */}
            {!game.started && !game.gameOver && (
                <StartScreen 
                    onStart={game.startGame} 
                    difficulty={game.difficulty} 
                    setDifficulty={game.setDifficulty} 
                />
            )}
            
            {game.gameOver && (
                <GameOver 
                    onRestart={game.restartGame} 
                    score={game.score} 
                />
            )}
            
            {game.paused && !game.gameOver && (
                <PauseOverlay />
            )}

            {/* Core Game Render Area */}
            <div style={{ position: 'relative', zIndex: 1 }}>
                <HUD 
                    score={game.score} 
                    highScore={game.highScore} 
                    level={game.level} 
                />
                <GameBoard 
                    snake={game.snake} 
                    food={game.food} 
                    obstacles={game.obstacles} // Add this line
                />
            </div>
        </div>
    );
}