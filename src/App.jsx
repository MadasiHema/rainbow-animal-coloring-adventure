import { useState } from "react";
import confetti from "canvas-confetti";
import "./App.css";

export default function App() {
  const [color, setColor] = useState("#FFD54F");
  const [stars, setStars] = useState(0);

  const colors = [
    "#FF5252",
    "#FFD740",
    "#40C4FF",
    "#69F0AE",
    "#E040FB",
  ];

  const changeColor = (newColor) => {
    setColor(newColor);
    setStars((prev) => prev + 1);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const audio = new Audio(
      "https://actions.google.com/sounds/v1/cartoon/pop.ogg"
    );
    audio.play();
  };

  return (
    <div className="app">
      <h1>🌈 Rainbow Animal Coloring Adventure</h1>

      <div className="lion" style={{ backgroundColor: color }}>
        🦁
      </div>

      <h2>Choose a Color</h2>

      <div className="color-box">
        {colors.map((c) => (
          <button
            key={c}
            className="circle"
            style={{ backgroundColor: c }}
            onClick={() => changeColor(c)}
          />
        ))}
      </div>

      <h2>⭐ Stars Collected: {stars}</h2>

      <button
        className="reset"
        onClick={() => {
          setStars(0);
          setColor("#FFD54F");
        }}
      >
        Reset
      </button>
    </div>
  );
}