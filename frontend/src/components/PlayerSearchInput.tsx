import React, { useEffect, useState } from "react"
import type { PlayerSuggestion } from "../api/types"
import "../styles/footdle/GuessFootballerStyle.css"
import apiService from "../api/api"

interface PlayerSearchInputProps {
  inputValue: string
  setInputValue: (value: string) => void
  onSelect?: (suggestion: PlayerSuggestion) => void
  excludedIds?: number[]
  placeholder?: string
  disabled?: boolean
  showSuggestions?: boolean
  minQueryLength?: number
  maxSuggestions?: number
  debounceMs?: number
  buttonText?: string
  onButtonClick?: () => void
  showClearButton?: boolean
  isLoading?: boolean
}

const PlayerSearchInput: React.FC<PlayerSearchInputProps> = ({
  inputValue,
  setInputValue,
  onSelect,
  excludedIds = [],
  placeholder = "Start typing a player...",
  disabled = false,
  showSuggestions = true,
  minQueryLength = 1,
  maxSuggestions = 5,
  debounceMs = 1000,
  buttonText,
  onButtonClick,
  showClearButton = true,
  isLoading = false,
}) => {
  const [suggestions, setSuggestions] = useState<PlayerSuggestion[]>([])
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false)
  const [suggestionError, setSuggestionError] = useState<string | null>(null)

  const trimmedInput = inputValue.trim()
  const needsMoreInput =
    trimmedInput.length > 0 && trimmedInput.length < minQueryLength

  const excludedKey = excludedIds.join(",")

  useEffect(() => {
    if (!trimmedInput || !showSuggestions) {
      setSuggestions([])
      setIsFetchingSuggestions(false)
      setSuggestionError(null)
      return
    }

    if (trimmedInput.length < minQueryLength) {
      setSuggestions([])
      setIsFetchingSuggestions(false)
      setSuggestionError(null)
      return
    }

    let isCancelled = false
    setIsFetchingSuggestions(true)
    setSuggestionError(null)

    const debounceId = window.setTimeout(async () => {
      try {
        const results = await apiService.searchPlayerSuggestions(
          trimmedInput,
          maxSuggestions
        )
        if (!isCancelled) {
          const filtered = results.filter(
            (player) => !excludedIds.includes(player.id)
          )
          setSuggestions(filtered)
          setSuggestionError(null)
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("Failed to fetch player suggestions", err)
          setSuggestions([])
          setSuggestionError(
            err instanceof Error && err.message.includes("Failed to fetch")
              ? "Unable to connect to server. Please check your connection."
              : `Failed to search players: ${err instanceof Error ? err.message : "Unknown error"}`
          )
        }
      } finally {
        if (!isCancelled) {
          setIsFetchingSuggestions(false)
        }
      }
    }, debounceMs)

    return () => {
      isCancelled = true
      window.clearTimeout(debounceId)
      setIsFetchingSuggestions(false)
    }
  }, [trimmedInput, showSuggestions, minQueryLength, maxSuggestions, debounceMs, excludedKey, excludedIds])

  const handleSuggestionSelect = (suggestion: PlayerSuggestion) => {
    if (disabled) return
    onSelect?.(suggestion)
    setInputValue("")
    setSuggestions([])
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showSuggestions) {
      if (e.key === "Enter" && !needsMoreInput && suggestions.length > 0) {
        e.preventDefault()
        handleSuggestionSelect(suggestions[0])
      }
    } else {
      if (e.key === "Enter" && onButtonClick) {
        e.preventDefault()
        onButtonClick()
      }
    }
  }

  const clearSearch = () => {
    setInputValue("")
    setSuggestions([])
    setIsFetchingSuggestions(false)
    setSuggestionError(null)
  }

  const renderSuggestionLabel = (suggestion: PlayerSuggestion) => {
    {/*if (suggestion.displayName) return suggestion.displayName
    if (suggestion.fullName && suggestion.fullName.trim().length > 0)
      return suggestion.fullName*/}
    return suggestion.name
  }

  return (
    <div className="guess-input-shell">
      {showSuggestions &&
        (trimmedInput ||
          isFetchingSuggestions ||
          suggestions.length > 0 ||
          needsMoreInput) && (
          <div className="suggestions-dropdown">
            {needsMoreInput && (
              <div className="suggestion-status">
                Type at least {minQueryLength} characters to search.
              </div>
            )}
            {isFetchingSuggestions && !needsMoreInput && (
              <div className="suggestion-status">Searching...</div>
            )}
            {!isFetchingSuggestions &&
              !needsMoreInput &&
              suggestions.length > 0 && (
                <ul>
                  {suggestions.map((suggestion) => (
                    <li key={suggestion.id}>
                      <button
                        type="button"
                        className="suggestion-option"
                        onClick={() => handleSuggestionSelect(suggestion)}
                        disabled={disabled}
                      >
                        {suggestion.logoUrl && (
                          <img src={suggestion.logoUrl} alt={suggestion.name} />
                        )}
                        <div>
                          <span className="suggestion-name">
                            {renderSuggestionLabel(suggestion)}
                          </span>
                          {suggestion.fullName &&
                            suggestion.fullName !== suggestion.name && (
                              <span className="suggestion-subtext">
                                {suggestion.fullName}
                              </span>
                            )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            {!isFetchingSuggestions &&
              trimmedInput &&
              !needsMoreInput &&
              suggestions.length === 0 && (
                <div
                  className={
                    suggestionError ? "suggestion-error" : "suggestion-status"
                  }
                >
                  {suggestionError || "No matches found."}
                </div>
              )}
            <div className="suggestion-hint">
              Select a player to submit your guess.
            </div>
          </div>
        )}

      <div className={`guess-input-box ${isLoading ? "loading" : ""}`}>
        <input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        {isLoading && <span className="loading-indicator">Loading...</span>}
        {showClearButton && !isLoading && (
          <button type="button" onClick={clearSearch} disabled={disabled}>
            ✖
          </button>
        )}
        {buttonText && onButtonClick && (
          <button type="button" onClick={onButtonClick} disabled={disabled}>
            {buttonText}
          </button>
        )}
      </div>
    </div>
  )
}

export default PlayerSearchInput
