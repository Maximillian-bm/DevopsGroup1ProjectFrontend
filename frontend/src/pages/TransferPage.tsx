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
import {getRandomMockPlayer} from "../api/mockData.ts";

// Id for the player used in this transfer guessing challenge
const CHALLENGE_PLAYER_ID = 33481

const USE_API_FOR_ANSWER = false // Uses mock data to select the correct player (recommended until you have a "random player" API endpoint)
const USE_API_FOR_SEARCH = true // Uses real API to search for players when user makes guesses

interface TransferPageProps {
  correctPlayer?: Player
}

const TransferPage: React.FC<TransferPageProps> = ({ correctPlayer: propCorrectPlayer }) => {
  const [correctPlayer, setCorrectPlayer] = useState<Player | null>(propCorrectPlayer || null)
  const [isLoading, setIsLoading] = useState(!propCorrectPlayer)
  const [error, setError] = useState<string | null>(null)

  const [clubs, setClubs] = useState<TransferClub[]>([])

  useEffect(() => {
    if (propCorrectPlayer) {
      setCorrectPlayer(propCorrectPlayer)
      setIsLoading(false)
      return
    }

    if (!USE_API_FOR_ANSWER) {
      const player = getRandomMockPlayer()
      setCorrectPlayer(player)
      setIsLoading(false)
      return
    }

    // Fallback: This won't work until backend has an endpoint for the correct player
    const loadChallenge = async () => {
      try {
        setError("Random player API not yet implemented. Using mock data.")
        const player: Player = await apiService.getPlayerWithClubLogo(CHALLENGE_PLAYER_ID)
        setCorrectPlayer(player)
      } catch (err) {
        setError(`Failed to load game: ${err instanceof Error ? err.message : 'Unknown error'}`)
      }

      try {
        // 2) Get transfer history
        const history: TransferHistoryResponse = await apiService.getTransferHistory(CHALLENGE_PLAYER_ID)
        const clubPath = buildClubPath(history.transfers)
        setClubs(clubPath)
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error"
        setError(`Failed to load transfer data: ${msg}`)
        setClubs([])
      }

      if ((clubs.length === 0)) {
        setError("Failed to load clubs data.")
      }

      setIsLoading(false)
    }

    loadChallenge()
  }, [propCorrectPlayer])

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
        {correctPlayer && clubs.length > 0 && <GuessTransfer correctPlayer={correctPlayer} useMockData={!USE_API_FOR_SEARCH} clubs={clubs} />}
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
