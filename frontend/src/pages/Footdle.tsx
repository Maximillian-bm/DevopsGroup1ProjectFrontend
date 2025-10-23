import React from "react";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle.tsx";

const Footdle: React.FC = () => {
  return (
    <div className="footdle-page">
      <PageTitle text="Footdle"/>
      <NavCircles />
      <div className="footdle-content">
        <div className="footdle-results" />
          <GuessFootballer />
        <div className="footdle-input-wrapper">
        </div>
      </div>
    </div>
  );
};

export default Footdle;
