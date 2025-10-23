import React from "react";
import AppTitle from "../components/AppTitle";
import GuessFootballer from "../components/Mainmode/GuessFootballer";
import "../styles/MainModeStyles/MainModePageStyles.css";
import NavCircles from "../components/NavCircles";

const MainMode: React.FC = () => {
  return (
    <div className="footdle-page">
      <div className="footdle-header">
        <AppTitle />
      </div>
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

export default MainMode;
