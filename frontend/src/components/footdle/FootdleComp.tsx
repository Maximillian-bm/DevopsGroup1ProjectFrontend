import React from "react";
import type { ComparisonResult } from "../../api/types";
import "../../styles/footdle/FootdlePlayerStyle.css";

interface GuessResult {
  playerId: number;
  playerName: string;
  comparison: {
    isCorrect: boolean;
    correctPlayerId: number | null;
    comparison: {
      nation: ComparisonResult;
      position: ComparisonResult;
      club: ComparisonResult;
      league: ComparisonResult;
      transfer: ComparisonResult;
      age: ComparisonResult;
      height: ComparisonResult;
      guessedNation: string;
      guessedPosition: string;
      guessedClub: string;
      guessedLeague: string;
      guessedTransferCount: number | null;
      guessedAge: number | null;
      guessedHeight: number | null;
    };
  };
}

interface FootdleCompProps {
  guess: GuessResult;
}

interface StatInfo {
  label: string;
  value: string;
  comparison: ComparisonResult;
  arrow?: string;
}

const FootdleComp: React.FC<FootdleCompProps> = ({ guess }) => {
  const { playerName, comparison } = guess;
  const comp = comparison.comparison;

  const getComparisonClass = (compResult: ComparisonResult): string => {
    switch (compResult) {
      case "Match":
        return "stat-correct";
      case "Higher":
      case "Lower":
        return "stat-close";
      case "NoMatch":
        return "stat-wrong";
      default:
        return "";
    }
  };

  const getArrow = (compResult: ComparisonResult): string => {
    if (compResult === "Higher") return "↑";
    if (compResult === "Lower") return "↓";
    return "";
  };

  const stats: StatInfo[] = [
    {
      label: "Nation",
      value: comp.guessedNation,
      comparison: comp.nation
    },
    {
      label: "Position",
      value: comp.guessedPosition,
      comparison: comp.position
    },
    {
      label: "Club",
      value: comp.guessedClub,
      comparison: comp.club
    },
    {
      label: "League",
      value: comp.guessedLeague,
      comparison: comp.league
    },
    {
      label: "Transfer",
      value: comp.guessedTransferCount?.toString() || "N/A",
      comparison: comp.transfer,
      arrow: getArrow(comp.transfer)
    },
    {
      label: "Age",
      value: comp.guessedAge?.toString() || "N/A",
      comparison: comp.age,
      arrow: getArrow(comp.age)
    },
    {
      label: "Height",
      value: comp.guessedHeight ? `${comp.guessedHeight}cm` : "N/A",
      comparison: comp.height,
      arrow: getArrow(comp.height)
    }
  ];

  return (
    <div className="player-row">
      <div className="player-info">
        <div className="player-name">{playerName}</div>
      </div>

      <div className="player-stats">
        {stats.map((stat) => (
          <div className={`stat-box ${getComparisonClass(stat.comparison)}`} key={stat.label}>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">
              {stat.value} {stat.arrow && <span className="arrow">{stat.arrow}</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FootdleComp;
