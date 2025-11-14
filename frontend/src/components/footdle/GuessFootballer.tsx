import React, { useState } from "react";
import type { Player } from "../../api/types";
import "../../styles/footdle/GuessFootballerStyle.css";
import FootdleComp from "./FootdleComp.tsx";
import { searchMockPlayersByName } from "../../api/mockData";
import apiService from "../../api/api";

interface GuessFootballerProps {
  correctPlayer: Player;
  useMockData?: boolean;
}

const GuessFootballer: React.FC<GuessFootballerProps> = ({ correctPlayer, useMockData = false }) => {
  const [guesses, setGuesses] = useState<Player[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameWon, setGameWon] = useState(false);

  const handleGuess = async () => {
    if (!inputValue.trim() || isLoading || gameWon) return;

    setIsLoading(true);
    setError(null);

    try {
      let player: Player | undefined;

      if (useMockData) {
        // Search by name in mock data
        const matches = searchMockPlayersByName(inputValue.trim());
        if (matches.length === 0) {
          setError("Player not found! Try names like 'Haaland', 'Salah', or 'Kane'");
          setIsLoading(false);
          return;
        }
        player = matches[0]; // Use first match
      } else {
        // Search by name using API
        player = await apiService.searchPlayerByName(inputValue.trim());
      }

      // Check if already guessed
      if (guesses.some(g => g.id === player!.id)) {
        setError("You already guessed this player!");
        setIsLoading(false);
        return;
      }

      // Add to guesses
      setGuesses((prev) => [...prev, player!]);
      setInputValue("");

      // Check if won
      if (player.id === correctPlayer.id) {
        setGameWon(true);
      }
    } catch (err) {
      setError(`Failed to fetch player: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleGuess();
  };

  return (
    <div className="guess-area">
      {gameWon && (
        <div className="game-won-message">
          🎉 Congratulations! You guessed {correctPlayer.name}!
        </div>
      )}

      <div className="guess-list">
        {guesses.length === 0 ? (
          <span className="no-guesses">No guesses yet!</span>
        ) : (
          guesses.map((guess, i) => (
            <FootdleComp key={i} player={guess} correctPlayer={correctPlayer} />
          ))
        )}
      </div>

      <div className="guess-input-box">
        <input
          type="text"
          placeholder="Enter player name..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading || gameWon}
        />
        <button onClick={handleGuess} disabled={isLoading || gameWon}>
          {isLoading ? "..." : "▶"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default GuessFootballer;
