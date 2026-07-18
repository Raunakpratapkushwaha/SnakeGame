import React from "react";
import { GRID_SIZE } from "../utils/constants";

export default function GameBoard({ snake, food, obstacles = [] }) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
                width: "400px",
                height: "400px",
                backgroundColor: "#1a1a1a",
                border: "2px solid #333",
                boxShadow: "0 0 20px rgba(0, 0, 0, 0.5)",
            }}
        >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                const x = i % GRID_SIZE;
                const y = Math.floor(i / GRID_SIZE);
                
                const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
                const isHead = snake[0].x === x && snake[0].y === y;
                const isFood = food.x === x && food.y === y;
                const isObstacle = obstacles.some((obs) => obs.x === x && obs.y === y);

                let bgColor = "transparent";
                let radius = "0";

                if (isHead) { bgColor = "#4ade80"; radius = "4px"; }
                else if (isSnake) { bgColor = "#22c55e"; radius = "4px"; }
                else if (isFood) { bgColor = "#ef4444"; radius = "50%"; }
                else if (isObstacle) { bgColor = "#737373"; radius = "2px"; } // Slate grey for walls

                return (
                    <div
                        key={i}
                        style={{
                            backgroundColor: bgColor,
                            borderRadius: radius,
                            margin: "1px",
                            transition: "background-color 0.1s ease",
                        }}
                    />
                );
            })}
        </div>
    );
}