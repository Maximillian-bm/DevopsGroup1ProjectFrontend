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
        <div className="hl-card-overlay">
          <h3>{player.name}</h3>
          <p className="hl-card-cost">
            {hiddenCost ? "??" : `${player.cost}M EUR`}
          </p>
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
  const [isLoading, setIsLoading] = useState(Boolean(apiUrl));
  const [statusMessage, setStatusMessage] = useState(
    apiUrl ? "Loading players..." : "Make a guess!"
  );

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

  const handleGuess = (guess: "higher" | "same" | "lower") => {
    if (!previousPlayer || !currentPlayer) return;

    const difference = currentPlayer.cost - previousPlayer.cost;
    console.log({ difference });
    const guessIsSame = guess === "same";
    if (guessIsSame) {
      if (difference == 0) {
        setScore((prev) => prev + 5);
        setStatusMessage(
          `${currentPlayer.name} costs the same as ${previousPlayer.name}!`
        );
      } else {
        setScore((prev) => prev - 3);
        setStatusMessage(
          `Wrong! ${currentPlayer.name} is valued at ${currentPlayer.cost}M vs ${previousPlayer.cost}M.`
        );
      }
      moveToNextPair();
      return
    }

    const guessedHigher = guess === "higher";
    const isCorrect =
      (guessedHigher && difference > 0) || (!guessedHigher && difference < 0);

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStatusMessage(
        `Correct! ${currentPlayer.name} is valued at ${currentPlayer.cost}M vs ${previousPlayer.cost}M.`
      );
    } else {
      setScore((prev) => prev - 1);
      setStatusMessage(
        `Wrong! ${currentPlayer.name} is ${Math.abs(difference)}M ${
          difference > 0 ? "higher" : "lower"
        } than ${previousPlayer.name}.`
      );
    }

    moveToNextPair();
  };

  return (
    <div className="higher-lower-comp">
      <header className="hl-header">
        <div className="info">
            Point System:
            <br />
                +1 point for a correct Higher/Lower guess
                <br />
                +5 points for a correct Same guess
                <br />
                -1 point for an incorrect Higher/Lower guess
                <br />
                -3 points for an incorrect Same guess
        </div>
        <div className="hl-score">Score: {score}</div>
      </header>

      <div className="hl-cards">
        <PlayerCard player={previousPlayer} label="Previous player" />
        <PlayerCard player={currentPlayer} label="Current player" hiddenCost />
      </div>

      <div className="hl-actions">
        <button
          type="button"
          onClick={() => handleGuess("lower")}
          disabled={!canPlayRound || isLoading}
        >
          Lower
        </button>
        <button
          type="button"
          onClick={() => handleGuess("same")}
          disabled={!canPlayRound || isLoading}
        >
          Same
        </button>
        <button
          type="button"
          onClick={() => handleGuess("higher")}
          disabled={!canPlayRound || isLoading}
        >
          Higher
        </button>
      </div>

      <p className="hl-status">
        {isLoading ? "Loading players..." : statusText}
      </p>
    </div>
  );
};

export default HigherLowerComp;
