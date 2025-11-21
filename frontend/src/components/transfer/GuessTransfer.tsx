import React, { useState } from "react"
import type { Player, PlayerSuggestion } from "../../api/types"
import type { Guess } from "./GuessList"
import type { Club as TransferClub } from "./TransferLogoRow"
import "../../styles/footdle/GuessFootballerStyle.css"
import TransferLogoRow from "./TransferLogoRow"
import GuessList from "./GuessList"
import PlayerSearchInput from "../PlayerSearchInput"
import apiService from "../../api/api"

interface GuessTransferProps {
  correctPlayer: Player
  clubs: TransferClub[]
  useMockData: boolean
}

const GuessTransfer: React.FC<GuessTransferProps> = ({
  correctPlayer,
  clubs,
  useMockData = false
}) => {
  const [guesses, setGuesses] = useState<Guess[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [gameWon, setGameWon] = useState(false)

  const handleGuess = async (suggestion: PlayerSuggestion) => {
    if (isLoading || gameWon) return

    setIsLoading(true)
    setError(null)

    try {
      const player: Player = await apiService.getPlayerLeagueAndClub(
        suggestion.id
      )

      console.log(player)

      if (guesses.some((g) => g.player.id === player.id)) {
        setError("You already guessed this player!")
        return
      }

      const isCorrect = player.id === correctPlayer.id

      setGuesses((prev) => [
        ...prev,
        { player, status: isCorrect ? "correct" : "wrong" },
      ])

      if (player.id === correctPlayer.id) {
        setGameWon(true)
      }
    } catch (err) {
      setError(
        `Failed to fetch player: ${err instanceof Error ? err.message : "Unknown error"}`
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="transfer-game-area">
      {gameWon && (
        <div className="game-won-message">
          🎉 Congratulations! You guessed {correctPlayer.name}!
        </div>
      )}

      {/* transfer path – user guesses from these clubs */}
      <TransferLogoRow clubs={clubs} />

      {/* guess history – correct guess shows small avatar */}
      <GuessList guesses={guesses} />

      <PlayerSearchInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        onSelect={handleGuess}
        placeholder="Name of player..."
        disabled={isLoading || gameWon}
        useMockData={useMockData}
        showSuggestions={true}
      />

      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default GuessTransfer
