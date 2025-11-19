import React, { useState } from "react";
import "../styles/HigherLower.css";
import {
  type HigherLowerPlayer,
  higherLowerPlayers,
} from "../assets/higherLowerInterface/interface";

const shufflePlayers = (): HigherLowerPlayer[] => {
  const shuffled = [...higherLowerPlayers];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const PlayerCard: React.FC<{
  player?: HigherLowerPlayer;
  label: string;
  hiddenCost?: boolean;
}> = ({ player, label, hiddenCost = false }) => {
  if (!player) {
    return (
      <div className="hl-card empty-card">
        <span className="hl-card-label">{label}</span>
        <p>Add more players to start the game.</p>
      </div>
    );
  }

  return (
    <div className="hl-card">
      <span className="hl-card-label">{label}</span>
      <div className="hl-card-img-wrapper">
        <img src={player.img} alt={player.name} />
      </div>
      <h3>{player.name}</h3>
      <p className="hl-card-cost">
        {hiddenCost ? "??" : `${player.cost}M EUR`}
      </p>
    </div>
  );
};

const HigherLowerComp: React.FC = () => {
  const [deck, setDeck] = useState<HigherLowerPlayer[]>(() => shufflePlayers());
  const [currentIndex, setCurrentIndex] = useState(1);
  const [score, setScore] = useState(0);
  const [statusMessage, setStatusMessage] = useState("Make a guess!");

  const previousPlayer = deck[currentIndex - 1];
  const currentPlayer = deck[currentIndex];

  const moveToNextPair = () => {
    setCurrentIndex((idx) => {
      const nextIndex = idx + 1;
      if (nextIndex >= deck.length) {
        setDeck(shufflePlayers());
        return 1;
      }
      return nextIndex;
    });
  };

  const handleGuess = (guess: "higher" | "lower") => {
    if (!previousPlayer || !currentPlayer) return;

    const difference = currentPlayer.cost - previousPlayer.cost;

    if (difference === 0) {
      setStatusMessage(
        `${currentPlayer.name} costs the same as ${previousPlayer.name}!`,
      );
      moveToNextPair();
      return;
    }

    const guessedHigher = guess === "higher";
    const isCorrect =
      (guessedHigher && difference > 0) || (!guessedHigher && difference < 0);

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStatusMessage(
        `Correct! ${currentPlayer.name} is valued at ${currentPlayer.cost}M vs ${previousPlayer.cost}M.`,
      );
    } else {
      setScore(0);
      setStatusMessage(
        `Wrong! ${currentPlayer.name} is ${Math.abs(difference)}M ${
          difference > 0 ? "higher" : "lower"
        } than ${previousPlayer.name}.`,
      );
    }

    moveToNextPair();
  };

  return (
    <div className="higher-lower-comp">
      <header className="hl-header">
        <div>
          <h2>Higher or Lower</h2>
          <p>Guess if the next player cost more or less than the previous one.</p>
        </div>
        <div className="hl-score">Score: {score}</div>
      </header>

      <div className="hl-cards">
        <PlayerCard player={previousPlayer} label="Previous player" />
        <PlayerCard player={currentPlayer} label="Current player" hiddenCost />
      </div>

      <div className="hl-actions">
        <button type="button" onClick={() => handleGuess("lower")}>
          Lower
        </button>
        <button type="button" onClick={() => handleGuess("higher")}>
          Higher
        </button>
      </div>

      <p className="hl-status">{statusMessage}</p>
    </div>
  );
};

export default HigherLowerComp;
