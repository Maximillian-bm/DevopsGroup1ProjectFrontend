// src/components/transfer/TransferLogoRow.tsx
import React from "react";
import "../../styles/TransferPage.css";

export interface Club {
  id: string;
  name: string;
  logoUrl?: string; // <- will come from API later
}

interface TransferLogoRowProps {
  clubs: Club[];
}

const TransferLogoRow: React.FC<TransferLogoRowProps> = ({ clubs }) => {
  return (
    <div className="transfer-logo-row">
      {clubs.slice(-4).map((club, index, sliced) => (
        <React.Fragment key={club.id}>
          <div className="team-logo-box">
            {club.logoUrl ? (
              <img
                src={club.logoUrl}
                alt={club.name}
                className="team-logo-img"
              />
            ) : (
              <div className="team-logo-placeholder">
                {club.name.charAt(0)}
              </div>
            )}
          </div>

    {index < sliced.length - 1 && (
      <span className="transfer-arrow">➜</span>
    )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default TransferLogoRow;
