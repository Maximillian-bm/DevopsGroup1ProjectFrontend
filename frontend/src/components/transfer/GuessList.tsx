import React from "react";
import "../../styles/TransferPage.css";
import type {Player} from "../../api/types.ts";

export type GuessStatus = "correct" | "wrong";

export interface Guess {
  player: Player;
  status: GuessStatus;
}

interface GuessListProps {
  guesses: Guess[];
}

const GuessList: React.FC<GuessListProps> = ({ guesses }) => {
  return (
    <div className="transfer-guess-list">
      {guesses.map((guess) => (
        <div
          key={guess.player.id}
          className={`transfer-guess-box transfer-guess-box--${guess.status}`}
        >
          {guess.player.logoUrl ? (
            <img
              src={guess.player.logoUrl}
              alt={guess.player.name}
              className="transfer-guess-avatar"
            />
          ) : (
            <div className="transfer-guess-avatar guess-avatar-placeholder">
              {guess.player.name.charAt(0)}
            </div>
          )}
          <span className="transfer-guess-name">{guess.player.name}</span>
        </div>
      ))}
    </div>
  );
};

export default GuessList;
