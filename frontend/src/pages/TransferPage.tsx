import React, { useState, useEffect } from "react";
import "../styles/footdle/FootdlePageStyles.css";
import "../styles/TransferPage.css";
import "../styles/footdle/GuessFootballerStyle.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import GuessList from "../components/transfer/GuessList";
import type { Guess } from "../components/transfer/GuessList";
import TransferLogoRow from "../components/transfer/TransferLogoRow";
import type { Club } from "../components/transfer/TransferLogoRow";

const TransferPage: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const [clubs, setClubs] = useState<Club[]>([]);
  const [guesses, setGuesses] = useState<Guess[]>([]);

  // TEMP: mock “API” data – replace this with real fetch later
  useEffect(() => {
// Til API integration
// useEffect(() => {
//   fetch("/api/transfer-of-the-day")
//     .then((res) => res.json())
//     .then((data) => {
//       setClubs(data.clubs);     // each club has id, name, logoUrl
//       setGuesses(data.guesses); // if you want to preload previous guesses
//     });
// }, []);


    // These could come from your backend instead
    setClubs([
      { id: "santos", name: "Santos" },
      { id: "barca", name: "Barcelona" },
      { id: "psg", name: "PSG" },
      { id: "alhilal", name: "Al Hilal" },
      { id: "santos2", name: "Santos" },
    ]);

    setGuesses([]);
    }, []);

  const handleGuess = () => {
    if (!inputValue.trim()) return;

    setGuesses((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: inputValue.trim(),
        status: "wrong", // later: check against answer from API
      },
    ]);

    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleGuess();
    }
  };

  return (
    <div className="transfer-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      <TransferLogoRow clubs={clubs} />

      <GuessList guesses={guesses} />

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

export default TransferPage;
