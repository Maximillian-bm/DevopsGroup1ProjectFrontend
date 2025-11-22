import React, { useState, useEffect } from "react"
import "../styles/footdle/FootdlePageStyles.css"
import "../styles/TransferPage.css"
import "../styles/footdle/GuessFootballerStyle.css"

import NavCircles from "../components/NavCircles"
import PageTitle from "../components/PageTitle"
import GuessTransfer from "../components/transfer/GuessTransfer"
import type { Club as TransferClub } from "../components/transfer/TransferLogoRow"

import apiService from "../api/api"

import type {
  Player,
  TransferHistoryResponse,
  TransferWithClubLogos,
} from "../api/types"

const USE_MOCK_DATA_FOR_ANSWER = true // Uses mock data to select the correct player (recommended until you have a "random player" API endpoint)
const MOCK_DATA_ANSWER_PLAYER_ID = 33481 // Id for the player used in this transfer guessing challenge

const TransferPage: React.FC = () => {
  const [correctPlayer, setCorrectPlayer] = useState<Player | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [clubs, setClubs] = useState<TransferClub[]>([])

  useEffect(() => {
    const loadChallenge = async () => {
      let player: Player | null = null

      try {
        if (USE_MOCK_DATA_FOR_ANSWER) {
          player = await apiService.getPlayerWithClubLogo(MOCK_DATA_ANSWER_PLAYER_ID)
          setCorrectPlayer(player)
        } else {
          setError("Random player API not yet implemented. Please use mock data for answer.")
          setIsLoading(false)
          return
        }
      } catch (err) {
        setError(`Failed to load game: ${err instanceof Error ? err.message : 'Unknown error'}`)
        setIsLoading(false)
        return
      }

      if (!player) {
        setError("Failed to load player data.")
        setIsLoading(false)
        return
      }

      try {
        const history: TransferHistoryResponse = await apiService.getTransferHistory(player.id)
        const clubPath = buildClubPath(history.transfers)
        setClubs(clubPath)
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error"
        setError(`Failed to load transfer data: ${msg}`)
        setClubs([])
      }

      if (clubs.length === 0) {
        setError("Failed to load clubs data.")
      }

      console.log(clubs.length)

      setIsLoading(false)
    }

    loadChallenge()
  })

  return (
    <div className="transfer-page">
      <PageTitle text="Transfer Guessing Game" />
      <NavCircles />

      <div>
        <p>{"isLoading: " + isLoading}</p>
        <p>{"error: " + error}</p>
        <p>{"correctPlayer: " + (correctPlayer ? correctPlayer.name : "null")}</p>
        <p>{"clubs: " + clubs.map(c => c.name).join(", ")}</p>
        <p>{"club length: " + clubs.length}</p>
      </div>

      <div className="transfer-body">
        {isLoading && <div className="loading-message">Loading transfer...</div>}
        {error && <div className="error-message">{error}</div>}
        {correctPlayer && clubs.length > 0 && <GuessTransfer correctPlayer={correctPlayer} clubs={clubs} />}
      </div>
    </div>
  )
}

export default TransferPage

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
