import React from "react";
import AppTitle from "../components/AppTitle";

const GameHub: React.FC = () => {
  return (
    <div className="gamehub-page">
      <AppTitle />
      <div className="home-actions">
        {/* Game selection grid will live here */}
      </div>
    </div>
  );
};

export default GameHub;
