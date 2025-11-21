import React, { useEffect, useState } from "react";
import type { Player, PlayerSuggestion } from "../../api/types";
import "../../styles/footdle/GuessFootballerStyle.css";
import FootdleComp from "./FootdleComp.tsx";
import { getMockPlayerById, searchMockPlayersByName } from "../../api/mockData";
import apiService from "../../api/api";

interface GuessFootballerProps {
  correctPlayer: Player;
  useMockData?: boolean;
}

const MIN_QUERY_LENGTH = 1;

const GuessFootballer: React.FC<GuessFootballerProps> = ({ correctPlayer, useMockData = false }) => {
  const [guesses, setGuesses] = useState<Player[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameWon, setGameWon] = useState(false);
  const [suggestions, setSuggestions] = useState<PlayerSuggestion[]>([]);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);
  const trimmedInput = inputValue.trim();
  const needsMoreInput = trimmedInput.length > 0 && trimmedInput.length < MIN_QUERY_LENGTH;

  useEffect(() => {
    if (!trimmedInput) {
      setSuggestions([]);
      setIsFetchingSuggestions(false);
      setSuggestionError(null);
      return;
    }

    if (trimmedInput.length < MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setIsFetchingSuggestions(false);
      setSuggestionError(null);
      return;
    }

    let isCancelled = false;
    setIsFetchingSuggestions(true);
    setSuggestionError(null);

    const debounceId = window.setTimeout(async () => {
      try {
        if (useMockData) {
          const matches = searchMockPlayersByName(trimmedInput).slice(0, 5);
          if (!isCancelled) {
            setSuggestions(
              matches.map((player) => ({
                id: player.id,
                name: player.name,
                fullName: player.name,
                logoUrl: player.logoUrl,
                score: 1000,
                displayName: player.name
              }))
            );
            setSuggestionError(null);
          }
        } else {
          const results = await apiService.searchPlayerSuggestions(trimmedInput, 5);
          if (!isCancelled) {
            setSuggestions(results);
            setSuggestionError(null);
          }
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to fetch player suggestions", err);
          setSuggestions([]);
          setSuggestionError(
            err instanceof Error && err.message.includes("Failed to fetch")
              ? "Unable to connect to server. Please check your connection."
              : `Failed to search players: ${err instanceof Error ? err.message : "Unknown error"}`
          );
        }
      } finally {
        if (!isCancelled) {
          setIsFetchingSuggestions(false);
        }
      }
    }, 300);

    return () => {
      isCancelled = true;
      window.clearTimeout(debounceId);
      setIsFetchingSuggestions(false);
    };
  }, [trimmedInput, useMockData]);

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
      setInputValue("");
      setSuggestions([]);

      if (player.id === correctPlayer.id) {
        setGameWon(true);
      }
    } catch (err) {
      setError(`Failed to fetch player: ${err instanceof Error ? err.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !needsMoreInput && suggestions.length > 0) {
      e.preventDefault();
      handleSuggestionSelect(suggestions[0]);
    }
  };

  const clearSearch = () => {
    setInputValue("");
    setSuggestions([]);
    setIsFetchingSuggestions(false);
    setError(null);
    setSuggestionError(null);
  };

  const renderSuggestionLabel = (suggestion: PlayerSuggestion) => {
    if (suggestion.displayName) return suggestion.displayName;
    if (suggestion.fullName && suggestion.fullName.trim().length > 0) return suggestion.fullName;
    return suggestion.name;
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

      <div className="guess-input-shell">
        {(trimmedInput || isFetchingSuggestions || suggestions.length > 0 || needsMoreInput) && (
          <div className="suggestions-dropdown">
            {needsMoreInput && (
              <div className="suggestion-status">Type at least {MIN_QUERY_LENGTH} characters to search.</div>
            )}
            {isFetchingSuggestions && !needsMoreInput && (
              <div className="suggestion-status">Searching...</div>
            )}
            {!isFetchingSuggestions && !needsMoreInput && suggestions.length > 0 && (
              <ul>
                {suggestions.map((suggestion) => (
                  <li key={suggestion.id}>
                    <button
                      type="button"
                      className="suggestion-option"
                      onClick={() => handleSuggestionSelect(suggestion)}
                      disabled={isLoading || gameWon}
                    >
                      {suggestion.logoUrl && (
                        <img src={suggestion.logoUrl} alt={suggestion.name} />
                      )}
                      <div>
                        <span className="suggestion-name">{renderSuggestionLabel(suggestion)}</span>
                        {suggestion.fullName && suggestion.fullName !== suggestion.name && (
                          <span className="suggestion-subtext">{suggestion.name}</span>
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {!isFetchingSuggestions && trimmedInput && !needsMoreInput && suggestions.length === 0 && (
              <div className={suggestionError ? "suggestion-error" : "suggestion-status"}>
                {suggestionError || "No matches found."}
              </div>
            )}
            <div className="suggestion-hint">Select a player to submit your guess.</div>
          </div>
        )}

        <div className="guess-input-box">
          <input
            type="text"
            placeholder="Start typing a player..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading || gameWon}
          />
          <button type="button" onClick={clearSearch} disabled={isLoading || gameWon}>
            ✖
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default GuessFootballer;
