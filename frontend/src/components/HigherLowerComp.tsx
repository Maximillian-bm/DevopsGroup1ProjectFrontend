import React, { useEffect, useState } from "react";
import "../styles/HigherLower.css";
import {
  type HigherLowerPlayer,
  higherLowerPlaceholderImg,
  higherLowerPlayers,
} from "../assets/higherLowerInterface/interface";

type ApiPlayerResponse = {
  name?: string;
  cost?: number | string | null;
  img?: string | null;
};

const parseCost = (value: ApiPlayerResponse["cost"]): number | null => {
  if (value === null || value === undefined) return null;
  const parsed = typeof value === "string" ? Number(value) : value;
  return Number.isFinite(parsed) ? parsed : null;
};

const normalizeApiPlayers = (
  payload: ApiPlayerResponse[]
): HigherLowerPlayer[] =>
  payload
    .map((player) => {
      const name = player.name?.trim();
      const cost = parseCost(player.cost);

      if (!name || cost === null) return null;

      return {
        name,
        cost,
        img: player.img?.trim() || higherLowerPlaceholderImg,
      };
    })
    .filter((player): player is HigherLowerPlayer => Boolean(player));

const shufflePlayers = (players: HigherLowerPlayer[]): HigherLowerPlayer[] => {
  const shuffled = [...players];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const PlayerCard: React.FC<{
  player?: HigherLowerPlayer;
  hiddenCost?: boolean;
  children?: React.ReactNode;
}> = ({ player, hiddenCost = false, children }) => {
  if (!player) {
    return (
      <div className="hl-card empty-card">
        <p>Add more players to start the game.</p>
      </div>
    );
  }

  return (
    <div className="hl-card">
      <div className="hl-card-img-wrapper">
        <img src={player.img} alt={player.name} />
        <div className="hl-card-overlay">
          <h3>{player.name}</h3>
          <p className="hl-card-cost">
            {hiddenCost ? "" : `${player.cost}M EUR`}
          </p>
          {children ? (
            <div className="hl-card-actions">{children}</div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const HigherLowerComp: React.FC = () => {
  const apiUrl = import.meta.env.VITE_HIGHER_LOWER_API;

  const [playerPool, setPlayerPool] =
    useState<HigherLowerPlayer[]>(higherLowerPlayers);
  const [deck, setDeck] = useState<HigherLowerPlayer[]>(() =>
    shufflePlayers(higherLowerPlayers)
  );
  const [currentIndex, setCurrentIndex] = useState(1);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lastScore, setLastScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showCorrectOverlay, setShowCorrectOverlay] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(apiUrl));
  const [statusMessage, setStatusMessage] = useState(
    apiUrl ? "Loading players..." : "Make a guess!"
  );
  const correctOverlayTimeoutRef = React.useRef<number | null>(null);

  useEffect(() => {
    const storedHighScore = localStorage.getItem("higherLowerHighScore");
    const parsedHighScore = storedHighScore ? Number(storedHighScore) : 0;
    if (Number.isFinite(parsedHighScore)) {
      setHighScore(parsedHighScore);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (correctOverlayTimeoutRef.current) {
        window.clearTimeout(correctOverlayTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!apiUrl) {
      setIsLoading(false);
      setStatusMessage("Make a guess!");
      return;
    }

    let cancelled = false;

    const fetchPlayers = async () => {
      try {
        setIsLoading(true);
        setStatusMessage("Loading players...");

        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const payload = (await response.json()) as ApiPlayerResponse[];
        if (cancelled) return;

        const normalized = normalizeApiPlayers(payload);
        const nextPool =
          normalized.length >= 2 ? normalized : higherLowerPlayers;

        setPlayerPool(nextPool);
        setDeck(shufflePlayers(nextPool));
        setCurrentIndex(1);
        setScore(0);
        setIsGameOver(false);
        setShowCorrectOverlay(false);
        setStatusMessage(
          normalized.length >= 2
            ? "Make a guess!"
            : "API returned too few players. Using demo data."
        );
      } catch (error) {
        if (cancelled) return;
        console.error("Failed to load higher/lower players:", error);
        setPlayerPool(higherLowerPlayers);
        setDeck(shufflePlayers(higherLowerPlayers));
        setCurrentIndex(1);
        setScore(0);
        setIsGameOver(false);
        setShowCorrectOverlay(false);
        setStatusMessage("Unable to load API data. Using demo players.");
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPlayers();

    return () => {
      cancelled = true;
    };
  }, [apiUrl]);

  const previousPlayer = deck[currentIndex - 1];
  const currentPlayer = deck[currentIndex];
  const canPlayRound = Boolean(previousPlayer && currentPlayer);
  const statusText =
    !isLoading && !canPlayRound
      ? "Need at least two players to play. Add more data to the API."
      : statusMessage;

  const moveToNextPair = () => {
    setCurrentIndex((idx) => {
      const nextIndex = idx + 1;
      if (nextIndex >= deck.length) {
        setDeck(shufflePlayers(playerPool));
        return 1;
      }
      return nextIndex;
    });
  };

  const resetGame = () => {
    setDeck(shufflePlayers(playerPool));
    setCurrentIndex(1);
    setScore(0);
    setIsGameOver(false);
    setShowCorrectOverlay(false);
    setStatusMessage("Make a guess!");
  };

  const updateHighScore = (nextScore: number) => {
    setHighScore((prevHighScore) => {
      if (nextScore > prevHighScore) {
        localStorage.setItem("higherLowerHighScore", String(nextScore));
        return nextScore;
      }
      return prevHighScore;
    });
  };

  const handleGuess = (guess: "higher" | "same" | "lower") => {
    if (!previousPlayer || !currentPlayer || isGameOver) return;

    const difference = currentPlayer.cost - previousPlayer.cost;
    console.log({ difference, guess });
    const guessedHigher = guess === "higher";
    const isCorrect =
      (guessedHigher && difference >= 0) || (!guessedHigher && difference <= 0);

    if (isCorrect) {
      if (correctOverlayTimeoutRef.current) {
        window.clearTimeout(correctOverlayTimeoutRef.current);
      }
      setShowCorrectOverlay(true);
      correctOverlayTimeoutRef.current = window.setTimeout(() => {
        setShowCorrectOverlay(false);
      }, 300);
      setScore((prev) => {
        const nextScore = prev + 1;
        updateHighScore(nextScore);
        return nextScore;
      });
      setStatusMessage(
        `Correct! ${currentPlayer.name} is valued at ${currentPlayer.cost}M vs ${previousPlayer.cost}M.`
      );
    } else {
      updateHighScore(score);
      setLastScore(score);
      setIsGameOver(true);
      setShowCorrectOverlay(false);
      setScore(0);
      setStatusMessage(
        `Wrong! ${currentPlayer.name} is ${Math.abs(difference)}M ${
          difference > 0 ? "higher" : "lower"
        } than ${previousPlayer.name}.`
      );
      return;
    }

    moveToNextPair();
  };

  return (
    <div className="higher-lower-comp">
      <div className="hl-header">
      <div className="hl-score">Score: {score}</div>
      <div className="hl-highScore">High Score: {highScore}</div>
      </div>
      <div className="hl-cards">
        <PlayerCard player={previousPlayer}>
        </PlayerCard>
        <PlayerCard player={currentPlayer} hiddenCost>
          <button
            type="button"
            onClick={() => handleGuess("lower")}
            disabled={!canPlayRound || isLoading || isGameOver}
          >
            Lower ⬇
          </button>
          <button
            type="button"
            onClick={() => handleGuess("higher")}
            disabled={!canPlayRound || isLoading || isGameOver}
          >
            Higher ⬆
          </button>
        </PlayerCard>
      </div>
      {isGameOver ? (
        <div className="hl-overlay">
          <div className="hl-overlay-content">
            <h2>Game Over</h2>
            <p>Your score: {lastScore}</p>
            <button type="button" onClick={resetGame}>
              Try again
            </button>
          </div>
        </div>
      ) : null}
      {showCorrectOverlay && !isGameOver ? (
        <div className="hl-overlay hl-overlay-success" aria-live="polite">
          <div className="hl-overlay-badge">Correct!</div>
        </div>
      ) : null}
    </div>
  );
};

export default HigherLowerComp;
