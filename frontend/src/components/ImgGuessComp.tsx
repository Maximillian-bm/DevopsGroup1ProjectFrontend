import React, { useState, useRef, useEffect } from "react";
import Crille from "../assets/Crille.png";
import "../styles/ImgGuess.css";
import Submit from "../assets/Submit.png";

const ImgGuessComp: React.FC = () => {
  const [isBlurred, setIsBlurred] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = new window.Image();
    img.src = Crille;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (isBlurred) {
        ctx.filter = "blur(10px)";
      } else {
        ctx.filter = "none";
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.filter = "none";
    };
  }, [isBlurred]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBlurred(false);
  };

  return (
    <div className="img-guess-comp">
      <div className="image-container">
        <canvas
          ref={canvasRef}
          width={350}
          height={350}
          className="image crille-image"
        />
      </div>

      <div className="input-container">
        <form className="input-section" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Guess the Foodball Player"
            className="guess-input"
            style={{ outline: "none", boxShadow: "none" }}
          />
          <button className="submit-button" type="submit">
            <img src={Submit} alt="Submit" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ImgGuessComp;
