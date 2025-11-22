import React, { useMemo, useState } from "react";
import type { PlayerSuggestion, FootdleComparisonResponse } from "../../api/types";
import "../../styles/footdle/GuessFootballerStyle.css";
import FootdleComp from "./FootdleComp.tsx";
import apiService from "../../api/api";
import PlayerSearchInput from "../PlayerSearchInput";

interface GuessResult {
  playerId: number;
  playerName: string;
  comparison: FootdleComparisonResponse;
}

const GuessFootballer: React.FC = () => {
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameWon, setGameWon] = useState(false);
  const [correctPlayerName, setCorrectPlayerName] = useState<string | null>(null);
  const excludedIds = useMemo(() => guesses.map((g) => g.playerId), [guesses]);

  const handleSuggestionSelect = async (suggestion: PlayerSuggestion) => {
    if (isLoading || gameWon) return;

    setIsLoading(true);
    setError(null);

    try {
      // Check if player was already guessed
      if (guesses.some((g) => g.playerId === suggestion.id)) {
        setError("You already guessed this player!");
        setIsLoading(false);
        return;
      }

      // Submit guess to backend
      const comparisonResult = await apiService.submitFootdleGuess(suggestion.id);

      // Add to guesses list
      const guessResult: GuessResult = {
        playerId: suggestion.id,
        playerName: suggestion.displayName,
        comparison: comparisonResult
      };

      setGuesses((prev) => [...prev, guessResult]);
      setInputValue("");

      // Check if game is won
      if (comparisonResult.isCorrect) {
        setGameWon(true);
        setCorrectPlayerName(suggestion.displayName);
      }
    } catch (err) {
      setError(`Failed to submit guess: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="guess-area">
      {gameWon && (
        <div className="game-won-message">
          🎉 Congratulations! You guessed {correctPlayerName}!
        </div>
      )}

      <div className="guess-list">
        {guesses.length === 0 ? (
          <span className="no-guesses">No guesses yet</span>
        ) : (
          guesses.reverse().map((guess, i) => (
            <FootdleComp key={i} guess={guess} />
          ))
        )}
      </div>

      <PlayerSearchInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        onSelect={handleSuggestionSelect}
        excludedIds={excludedIds}
        placeholder="Name of player..."
        disabled={isLoading || gameWon}
        showSuggestions={true}
        isLoading={isLoading}
      />

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default GuessFootballer;
