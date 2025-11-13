import React from "react";
import "../../styles/TransferPage.css";

export type GuessStatus = "correct" | "wrong";

export interface Guess {
  id: string;
  name: string;
  imageUrl?: string; // <- will come from API later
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
          key={guess.id}
          className={`transfer-guess-box transfer-guess-box--${guess.status}`}
        >
          {guess.imageUrl ? (
            <img
              src={guess.imageUrl}
              alt={guess.name}
              className="transfer-guess-avatar"
            />
          ) : (
            <div className="transfer-guess-avatar guess-avatar-placeholder">
              {guess.name.charAt(0)}
            </div>
          )}
          <span className="transfer-guess-name">{guess.name}</span>
        </div>
      ))}
    </div>
  );
};

export default GuessList;
