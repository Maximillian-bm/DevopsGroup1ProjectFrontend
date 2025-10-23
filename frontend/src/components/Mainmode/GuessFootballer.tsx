import React, { useState } from "react";
import "../../styles/MainModeStyles/GuessFootballerStyle.css";
import MainModeComp from "./MainModeComp";

const GuessFootballer: React.FC = () => {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  const handleGuess = () => {
    if (!inputValue.trim()) return;
    setGuesses((prev) => [...prev, inputValue.trim()]);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleGuess();
  };

  return (
    <div className="guess-container">
      <div className="guess-input-box">
        <input
          type="text"
          placeholder="Write footballer..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleGuess}>▶</button>
      </div>

      <div className="guesses-list">
        {guesses.map((guess, i) => (
          <MainModeComp key={i} playerName={guess} />
        ))}
      </div>
    </div>
  );
};

export default GuessFootballer;
