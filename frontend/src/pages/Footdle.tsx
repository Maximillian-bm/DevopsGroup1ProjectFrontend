import React, { useState, useEffect } from "react";
import type { Player } from "../api/types";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import { getRandomMockPlayer } from "../api/mockData";

// GAME CONFIGURATION:
// - USE_MOCK_DATA_FOR_ANSWER: Uses mock data to select the correct player (recommended until you have a "random player" API endpoint)
// - USE_REAL_API_FOR_SEARCH: Uses real API to search for players when user makes guesses
const USE_MOCK_DATA_FOR_ANSWER = true;
const USE_REAL_API_FOR_SEARCH = true; // Try using /players?name= endpoint

interface FootdleProps {
  correctPlayer?: Player;
}

const Footdle: React.FC<FootdleProps> = ({ correctPlayer: propCorrectPlayer }) => {
  const [correctPlayer, setCorrectPlayer] = useState<Player | null>(propCorrectPlayer || null);
  const [isLoading, setIsLoading] = useState(!propCorrectPlayer);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (propCorrectPlayer) {
      setCorrectPlayer(propCorrectPlayer);
      setIsLoading(false);
      return;
    }

    if (USE_MOCK_DATA_FOR_ANSWER) {
      const player = getRandomMockPlayer();
      setCorrectPlayer(player);
      setIsLoading(false);
      return;
    }

    // Fallback: This won't work until backend has a "get random player" endpoint
    const fetchCorrectPlayer = async () => {
      try {
        setError("Random player API not yet implemented. Using mock data.");
        const player = getRandomMockPlayer();
        setCorrectPlayer(player);
      } catch (err) {
        setError(`Failed to load game: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCorrectPlayer();
  }, [propCorrectPlayer]);

  return (
    <div className="footdle-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      <div className="footdle-body">
        {isLoading && <div className="loading-message">Loading game...</div>}
        {error && <div className="error-message">{error}</div>}
        {correctPlayer && <GuessFootballer correctPlayer={correctPlayer} useMockData={!USE_REAL_API_FOR_SEARCH} />}
      </div>
    </div>
  );
};

export default Footdle;
