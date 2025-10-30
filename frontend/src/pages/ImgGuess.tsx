import React from "react";
import ImgGuessComp from "../components/ImgGuessComp";
import NavCircles from "../components/NavCircles";
import "../styles/ImgGuess.css";
import PageTitle from "../components/PageTitle";

const ImgGuess: React.FC = () => {
  return (
    <div className="ImgGuess-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      <div className="ImgGuess-body">
        <ImgGuessComp />
      </div>
    </div>
  );
};

export default ImgGuess;
