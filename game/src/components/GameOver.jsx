import React from "react";

export default function GameOver({ onRestart, score }) {
    return (
        <div style={containerStyle}>
            <h1 style={titleStyle}>CRITICAL FAILURE</h1>
            <p style={scoreStyle}>FINAL SCORE: {score}</p>
            <button onClick={onRestart} style={buttonStyle}>
                REBOOT SYSTEM
            </button>
        </div>
    );
}

const containerStyle = {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15, 15, 15, 0.9)",
    zIndex: 10,
};

const titleStyle = { color: "#ef4444", letterSpacing: "4px", fontSize: "3rem", margin: "0 0 10px 0" };
const scoreStyle = { color: "#e5e5e5", fontSize: "1.5rem", fontFamily: "monospace", margin: "10px 0 30px 0" };
const buttonStyle = {
    padding: "15px 30px", fontSize: "1.2rem", fontWeight: "bold",
    cursor: "pointer", backgroundColor: "#1a1a1a", color: "#ef4444",
    border: "2px solid #ef4444", borderRadius: "4px", letterSpacing: "2px",
};