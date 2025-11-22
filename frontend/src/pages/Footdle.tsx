import React, { useState, useEffect } from "react";
import type { Player } from "../api/types";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import { getRandomMockPlayer } from "../api/mockData";

const USE_MOCK_DATA_FOR_ANSWER = true // Uses mock data to select the correct player (recommended until you have a "random player" API endpoint)

const Footdle: React.FC = () => {
  const [correctPlayer, setCorrectPlayer] = useState<Player | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (USE_MOCK_DATA_FOR_ANSWER) {
      const player = getRandomMockPlayer()
      setCorrectPlayer(player)
      setIsLoading(false)
      return
    }

    // Fallback: This won't work until backend has an endpoint for the correct player
    try {
      setError("Random player API not yet implemented. Using mock data.")
      const player = getRandomMockPlayer()
      setCorrectPlayer(player)
    } catch (err) {
      setError(`Failed to load game: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  })

  return (
    <div className="footdle-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      <div className="footdle-body">
        {isLoading && <div className="loading-message">Loading game...</div>}
        {error && <div className="error-message">{error}</div>}
        {correctPlayer && <GuessFootballer correctPlayer={correctPlayer}/>}
      </div>
    </div>
  )
}

export default Footdle;
