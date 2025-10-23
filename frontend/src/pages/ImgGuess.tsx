import React from "react";
import ImgGuessComp from "../components/ImgGuessComp";

const ImgGuess: React.FC = () => {
  return (
    <div className="ImgGuess-page">
      <ImgGuessComp />
      <div className="home-actions">
        {/* Game selection grid will live here */}
      </div>
    </div>
  );
};

export default ImgGuess;