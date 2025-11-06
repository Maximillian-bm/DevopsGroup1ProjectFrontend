import React from "react";
import "../styles/TransferPage.css";

interface TransferCompProps {
  TeamName: string;
}

const TransferComp: React.FC<TransferCompProps> = ({ TeamName }) => {
  const headers = ["Team"]

  return (
    <div className="player-row">
      <div className="player-info">
        <div className="player-img" />
        <div className="player-name">{TeamName}</div>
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

export default TransferComp;
