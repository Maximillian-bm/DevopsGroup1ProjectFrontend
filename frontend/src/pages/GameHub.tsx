import React from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import "../styles/GameHub.css";

interface GameConfig {
  id: string;
  label: string;
  to?: string;
}

const games: GameConfig[] = [
  { id: "foodle", label: "Foodle", to: "/foodle" },
  { id: "higher-lower", label: "Higher\nor\nLower", to: "/higherLower" },
  { id: "transfer-history", label: "Transfer\nHistory", to: "/transfer" },
  { id: "guess-image", label: "Guess\nthe\nImage", to: "/imgGuess" },
];

const GameHub: React.FC = () => {
  return (
    <div className="gamehub-page">
      <PageTitle text="Games" />
      <div className="game-grid">
        {games.map((game) =>
          game.to ? (
            <Link key={game.id} to={game.to} className="game-card game-card--link">
              <span>{game.label}</span>
            </Link>
          ) : (
            <div key={game.id} className="game-card game-card--disabled">
              <span>{game.label}</span>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default GameHub;
