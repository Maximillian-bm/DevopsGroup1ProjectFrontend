import React, { useState } from "react";
import type { Player, PlayerSuggestion } from "../../api/types";
import "../../styles/footdle/GuessFootballerStyle.css";
import FootdleComp from "./FootdleComp.tsx";
import { getMockPlayerById } from "../../api/mockData";
import apiService from "../../api/api";
import PlayerSearchInput from "../PlayerSearchInput";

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

  const handleSuggestionSelect = async (suggestion: PlayerSuggestion) => {
    if (isLoading || gameWon) return;

    setIsLoading(true);
    setError(null);

    try {
      let player: Player | undefined;

      if (useMockData) {
        player = getMockPlayerById(suggestion.id);
        if (!player) {
          throw new Error("Player not found in mock data");
        }
      } else {
        player = await apiService.getPlayerLeagueAndClub(suggestion.id);
      }

      console.log(player)

      if (guesses.some((g) => g.id === player.id)) {
        setError("You already guessed this player!");
        return;
      }

      setGuesses((prev) => [...prev, player]);

      if (player.id === correctPlayer.id) {
        setGameWon(true);
      }
    } catch (err) {
      setError(`Failed to fetch player: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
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

      <PlayerSearchInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        onSelect={handleSuggestionSelect}
        placeholder="Name of player..."
        disabled={isLoading || gameWon}
        useMockData={useMockData}
        showSuggestions={true}
      />

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default GuessFootballer;
