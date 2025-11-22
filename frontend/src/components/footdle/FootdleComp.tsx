import React from "react";
import type {
  ComparisonResult,
  FootdleComparisonResponse,
  FootdlePlayerComparison
} from "../../api/types";
import "../../styles/footdle/FootdlePlayerStyle.css";

type FootdleGuess = {
  playerId: number;
  playerName: string;
  comparison: FootdleComparisonResponse;
};

interface FootdleCompProps {
  guess: FootdleGuess;
}

interface StatInfo {
  label: string;
  value: string;
  comparison: ComparisonResult;
  arrow?: string;
  logo?: string | null;
}

const FootdleComp: React.FC<FootdleCompProps> = ({ guess }) => {
  const { playerName, comparison } = guess;
  const comp: FootdlePlayerComparison = comparison.comparison;

  const getComparisonClass = (compResult: ComparisonResult): string => {
    switch (compResult) {
      case "Match":
        return "stat-correct";
      case "Higher":
      case "Lower":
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
      comparison: comp.club,
      logo: comp.guessedClubLogo
    },
    {
      label: "League",
      value: comp.guessedLeague,
      comparison: comp.league,
      logo: comp.guessedLeagueLogo
    },
    {
      label: "Transfer",
      value: comp.guessedTransferPrice || "Free",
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
        {stats.map((stat) => {
          const hasLogo = Boolean(stat.logo);
          const backgroundStyle = hasLogo
            ? {
                backgroundImage: `linear-gradient(135deg, rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.42)), url(${stat.logo})`,
                backgroundSize: 'cover, 75%',
                backgroundPosition: 'center, center',
                backgroundRepeat: 'no-repeat, no-repeat'
              }
            : undefined;

          return (
            <div
              className={`stat-box ${getComparisonClass(stat.comparison)} ${hasLogo ? "stat-box--with-logo" : ""}`}
              key={stat.label}
              style={backgroundStyle}
            >
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">
                {stat.value} {stat.arrow && <span className="arrow">{stat.arrow}</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FootdleComp;
