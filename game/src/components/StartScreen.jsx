import React from "react";

export default function StartScreen({ onStart, difficulty, setDifficulty }) {
    return (
        <div style={containerStyle}>
            <h1 style={titleStyle}>SYSTEM CALIBRATED</h1>
            
            <div style={controlsContainer}>
                <p style={subtitleStyle}>Use W, A, S, D or Arrow Keys to navigate.</p>
                <p style={subtitleStyle}>Press Spacebar to pause.</p>
            </div>

            <div style={difficultyContainer}>
                <span style={{ color: '#a3a3a3', marginRight: '15px', fontFamily: 'monospace' }}>DIFFICULTY:</span>
                {["EASY", "MEDIUM", "HARD"].map((level) => (
                    <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        style={{
                            ...difficultyButtonStyle,
                            backgroundColor: difficulty === level ? "#4ade80" : "transparent",
                            color: difficulty === level ? "#1a1a1a" : "#4ade80",
                        }}
                    >
                        {level}
                    </button>
                ))}
            </div>

            <button onClick={onStart} style={startButtonStyle}>
                INITIALIZE SEQUENCE
            </button>
        </div>
    );
}

// Styles
const containerStyle = {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", backgroundColor: "rgba(15, 15, 15, 0.9)", zIndex: 10,
};
const titleStyle = { color: "#4ade80", letterSpacing: "4px", fontSize: "2.5rem", margin: "0 0 20px 0" };
const controlsContainer = { textAlign: "center", marginBottom: "30px" };
const subtitleStyle = { color: "#a3a3a3", margin: "5px 0", fontFamily: "monospace" };
const difficultyContainer = { display: "flex", alignItems: "center", marginBottom: "30px" };
const difficultyButtonStyle = {
    padding: "8px 16px", margin: "0 5px", fontSize: "0.9rem", fontWeight: "bold",
    cursor: "pointer", border: "1px solid #4ade80", borderRadius: "4px", letterSpacing: "1px",
    transition: "all 0.2s ease"
};
const startButtonStyle = {
    padding: "15px 30px", fontSize: "1.2rem", fontWeight: "bold",
    cursor: "pointer", backgroundColor: "#1a1a1a", color: "#4ade80",
    border: "2px solid #4ade80", borderRadius: "4px", letterSpacing: "2px",
    transition: "all 0.2s ease"
};