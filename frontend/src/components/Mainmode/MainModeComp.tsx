import React from "react";
import "../../styles/MainModeStyles/PlayerMainModeStyle.css";
interface PlayerProps {
  playerName: string;
}

const MainModeComp: React.FC<PlayerProps> = ({ playerName }) => {
  const headers = ["Nation", "Position", "Club", "Liga", "Transfer", "Age", "Height"];

  return (
    <div className="player-row">
      <div className="player-info">
        <div className="player-img" />
        <div className="player-name">{playerName}</div>
      </div>

      <div className="player-stats">
        {headers.map((header) => (
          <div className="stat-box" key={header}>
            <span className="stat-label">{header}</span>
            <span className="stat-value">--</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainModeComp;
