import React from "react";
import "../styles/TransferPage.css";

type GuessStatus = "correct" |  "wrong";

interface TransferCompProps {
  TeamName: string;
  status?: GuessStatus; // optional: "correct", "present", "wrong"
}

const TransferComp: React.FC<TransferCompProps> = ({ TeamName, status }) => {
  const headers = ["Team"];

  // Add a modifier class based on guess status (for colors)
  const statusClass =
    status === "correct"
      ? "stat-box--correct"
      : status === "wrong"
      ? "stat-box--wrong"
      : "";

  return (
    <div className="player-row">
      <div className="player-stats">
        {headers.map((header) => (
          <div className={`stat-box ${statusClass}`} key={header}>
            <span className="stat-label">{header}</span>
            <span className="stat-value">{TeamName || "--"}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransferComp;
