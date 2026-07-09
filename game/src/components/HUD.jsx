import React from "react";

export default function HUD({ score, highScore, level }) {
    return (
        <div 
            style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                width: '400px', 
                marginBottom: '15px', 
                color: '#e5e5e5', 
                fontFamily: 'monospace', 
                fontSize: '1.2rem',
                fontWeight: 'bold'
            }}
        >
            <div>SCORE: <span style={{ color: '#4ade80' }}>{score}</span></div>
            <div>LEVEL: <span style={{ color: '#60a5fa' }}>{level}</span></div>
            <div>BEST: <span style={{ color: '#fbbf24' }}>{highScore}</span></div>
        </div>
    );
}