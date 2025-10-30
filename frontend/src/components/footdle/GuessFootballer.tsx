import React, { useState } from "react";
import "../../styles/footdle/GuessFootballerStyle.css";
import FootdleComp from "./FootdleComp.tsx";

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
    <div className="guess-area">
      <div className="guess-list">
        {guesses.length === 0 ? (
          <span className="no-guesses">No guesses yet!</span>
          
        ) : (
          guesses.map((guess, i) => <FootdleComp key={i} playerName={guess} />)
        )}
      </div>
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
    </div>
  );
};

export default GuessFootballer;
