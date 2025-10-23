import React from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import "../styles/GameHub.css";

const GameHub: React.FC = () => {
  const games = [
    { id: "foodle", label: "Foodle", to: "/foodle" },
    { id: "higher-lower", label: "Higher or Lower (coming soon)" },
    { id: "transfer-history", label: "Transfer History (coming soon)" },
    { id: "guess-image", label: "Guess an Image (coming soon)" },
  ];

  return (
    <div className="gamehub-page">
      <PageTitle text="Games" />
      <div className="game-grid">
        {games.map((game) =>
          game.to ? (
            <Link key={game.id} to={game.to} className="game-card">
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
