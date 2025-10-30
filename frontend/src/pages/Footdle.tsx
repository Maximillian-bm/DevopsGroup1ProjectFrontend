import React from "react";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";

const Footdle: React.FC = () => {
  return (
    <div className="footdle-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      <div className="footdle-body">
        <GuessFootballer />
      </div>
    </div>
  );
};

export default Footdle;
