import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div>
      <h1>HEJ MED DIG</h1>
      <div>
        <Link to="/foodle" className="foodle-btn">
          Foodle
        </Link>
      </div>
    </div>
  );
};

export default Home;
