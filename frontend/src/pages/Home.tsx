import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div>
      <h1 style={{ 
        color: "white", 
        textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
        fontSize: "96px",
        fontFamily: "Nunito",
        textAlign: "center",
        marginTop: "20vh"
        }}>Footdle</h1>
      <div style={{ marginTop: "40px" }}>
        <Link to="/main_mode" className="play-btn">
          Play
        </Link>
      </div>
    </div>
  );
};

export default Home;
