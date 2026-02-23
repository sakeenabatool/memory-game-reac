import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";

function WinMessage({ onPlayAgain }) {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={styles.overlay}>
      <Confetti width={dimensions.width} height={dimensions.height} />
      <div style={styles.messageBox}>
        <h1 style={styles.message}>🎉 You Won! 🎉</h1>
        <button style={styles.button} onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default WinMessage;

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(253, 233, 201, 0.9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    flexDirection: "column",
  },
  messageBox: {
    backgroundColor: "#fff8ec",
    padding: "3rem 4rem",
    borderRadius: "24px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
    border: "2px solid #f0d7b2",
  },
  message: {
    fontSize: "3rem",
    color: "#e59b4e",
    marginBottom: "1.5rem",
  },
  button: {
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#f4b266",
    color: "#fff",
    cursor: "pointer",
    transition: "transform 0.1s ease",
  },
};
