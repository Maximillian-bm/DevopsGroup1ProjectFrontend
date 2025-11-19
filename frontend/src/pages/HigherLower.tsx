import React from "react";
import HigherLowerComp from "../components/HigherLowerComp";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";

const HigherLower: React.FC = () => {
  return (
    <div className="footdle-page">
      <PageTitle text="Higher or Lower" />
      <NavCircles />

      <div className="higherLower-body">
        <HigherLowerComp />
      </div>
    </div>
  );
};

export default HigherLower;
