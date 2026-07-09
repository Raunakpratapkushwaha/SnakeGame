import React from "react";

export default function PauseOverlay() {
    return (
        <div style={containerStyle}>
            <h2 style={titleStyle}>SYSTEM PAUSED</h2>
        </div>
    );
}

const containerStyle = {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 5,
};

const titleStyle = { color: "#fbbf24", letterSpacing: "6px", fontSize: "2rem", margin: 0 };