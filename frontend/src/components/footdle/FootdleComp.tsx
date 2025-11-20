import React from "react";
import type { Player } from "../../api/types";
import "../../styles/footdle/FootdlePlayerStyle.css";

type ComparisonResult = "correct" | "wrong" | "close";

interface PlayerProps {
  player: Player;
  correctPlayer?: Player;
}

interface StatInfo {
  label: string;
  value: string;
  comparison?: ComparisonResult;
}

const FootdleComp: React.FC<PlayerProps> = ({ player, correctPlayer }) => {
  const getComparisonClass = (comparison?: ComparisonResult): string => {
    if (!comparison) return "";
    return `stat-${comparison}`;
  };

  const compareValues = (guessValue: string | number, correctValue: string | number): ComparisonResult => {
    if (guessValue === correctValue) return "correct";

    // For age, check if within 2 years
    if (typeof guessValue === "number" && typeof correctValue === "number") {
      return Math.abs(guessValue - correctValue) <= 2 ? "close" : "wrong";
    }

    return "wrong";
  };

  const stats: StatInfo[] = correctPlayer ? [
    {
      label: "Nation",
      value: player.nationality,
      comparison: compareValues(player.nationality, correctPlayer.nationality)
    },
    {
      label: "Position",
      value: player.position,
      comparison: compareValues(player.position, correctPlayer.position)
    },
    {
      label: "Club",
      value: player.club.clubName,
      comparison: compareValues(player.club.clubName, correctPlayer.club.clubName)
    },
    {
      label: "League",
      value: player.league.leagueName,
      comparison: compareValues(player.league.leagueName, correctPlayer.league.leagueName)
    },
    {
      label: "Transfer",
      value: player.latestTransfer?.fee || "N/A",
      comparison: compareValues(player.latestTransfer?.fee || "N/A", correctPlayer.latestTransfer?.fee || "N/A")
    },
    {
      label: "Age",
      value: player.age.toString(),
      comparison: compareValues(player.age, correctPlayer.age)
    },
    {
      label: "Height",
      value: player.height,
      comparison: compareValues(player.height, correctPlayer.height)
    }
  ] : [
    { label: "Nation", value: player.nationality },
    { label: "Position", value: player.position },
    { label: "Club", value: player.club.clubName },
    { label: "League", value: player.league.leagueName },
    { label: "Transfer", value: player.latestTransfer?.fee || "N/A" },
    { label: "Age", value: player.age.toString() },
    { label: "Height", value: player.height }
  ];

  return (
    <div className="player-row">
      <div className="player-info">
        {player.logoUrl && <img src={player.logoUrl} alt={player.name} className="player-img" />}
        {!player.logoUrl && <div className="player-img" />}
        <div className="player-name">{player.name}</div>
      </div>

      <div className="player-stats">
        {stats.map((stat) => (
          <div className={`stat-box ${getComparisonClass(stat.comparison)}`} key={stat.label}>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FootdleComp;
