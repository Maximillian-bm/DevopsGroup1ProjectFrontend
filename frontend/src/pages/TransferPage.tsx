import React, { useState, useEffect } from "react"
import "../styles/footdle/FootdlePageStyles.css"
import "../styles/TransferPage.css"
import "../styles/footdle/GuessFootballerStyle.css"

import NavCircles from "../components/NavCircles"
import PageTitle from "../components/PageTitle"
import GuessList, {type Guess, type GuessStatus} from "../components/transfer/GuessList"
import TransferLogoRow, {
  type Club as TransferClub,
} from "../components/transfer/TransferLogoRow"
import PlayerSearchInput from "../components/PlayerSearchInput"

import apiService from "../api/api"

import type {
  Player, PlayerSuggestion,
  TransferHistoryResponse,
  TransferWithClubLogos,
} from "../api/types"

// Id for the player used in this transfer guessing challenge
const CHALLENGE_PLAYER_ID = 33481

// Helper: build ordered club path from transfer history
function buildClubPath(
  transfers: TransferWithClubLogos[]
): TransferClub[] {
  const ordered: TransferClub[] = []
  const seen = new Set<string>()

  for (const t of transfers) {
    // from club
    if (t.fromClub?.id && !seen.has(t.fromClub.id)) {
      ordered.push({
        id: t.fromClub.id,
        name: t.fromClub.name,
        logoUrl: t.fromClub.logo,
      })
      seen.add(t.fromClub.id)
    }

    // to club
    if (t.toClub?.id && !seen.has(t.toClub.id)) {
      ordered.push({
        id: t.toClub.id,
        name: t.toClub.name,
        logoUrl: t.toClub.logo,
      })
      seen.add(t.toClub.id)
    }
  }

  return ordered
}

interface TransferPageProps {
  correctPlayer: Player;
}

const TransferPage: React.FC<TransferPageProps> = ({correctPlayer}) => {
  const [guesses, setGuesses] = useState<Guess[]>([])
  const [inputValue, setInputValue] = useState("")
  const [clubs, setClubs] = useState<TransferClub[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    const loadChallenge = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // 1) Get challenge player (name + image/club logo)
        const player: Player = await apiService.getPlayerWithClubLogo(
          CHALLENGE_PLAYER_ID
        )

        console.log(player)

        // 2) Get transfer history
        const history: TransferHistoryResponse =
          await apiService.getTransferHistory(CHALLENGE_PLAYER_ID)

        const clubPath = buildClubPath(history.transfers)
        setClubs(clubPath)

        setGuesses([])
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error"
        setError(`Failed to load transfer data: ${msg}`)
        setClubs([])
        setGuesses([])
      } finally {
        setIsLoading(false)
      }
    }

    loadChallenge()
  }, [])

  const handleGuess = async (suggestion: PlayerSuggestion) => {
    if (isLoading || gameWon) return;

    setIsLoading(true);
    setError(null);

    try {
      const player: Player = await apiService.getPlayerLeagueAndClub(suggestion.id);

      console.log(player)

      if (guesses.some((g) => g.player.id === player.id)) {
        setError("You already guessed this player!");
        return;
      }

      const isCorrect = player.id === correctPlayer.id;

      setGuesses((prev) => [...prev, {player, isCorrect ? "correct" : "wrong"}]);

      if (player.id === correctPlayer.id) {
        setGameWon(true);
      }
    } catch (err) {
      setError(`Failed to fetch player: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="transfer-page">
      {/* Title no longer says "of the Day" */}
      <PageTitle text="Transfer Guessing Game" />
      <NavCircles />

      {isLoading && <div className="loading-message">Loading transfer...</div>}
      {error && <div className="error-message">{error}</div>}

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
        showSuggestions={true}
        showClearButton={false}
      />
    </div>
  )
}

export default TransferPage
