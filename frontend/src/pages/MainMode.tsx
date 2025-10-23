import React from "react";
import NavCircles from "../components/NavCircles";
import AppTitle from "../components/AppTitle";
import "../styles/NavCircles.css";

const MainMode: React.FC = () => {
  return (
    <div className="main_mode" style={{ position: "relative", minHeight: "100vh" }}>
      <AppTitle />

      <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
        <NavCircles />
      </div>

      <div style={{ textAlign: "center", marginTop: "15vh" }}>
        <h1>Ting </h1>
      </div>
    </div>
  );
};

export default MainMode;
