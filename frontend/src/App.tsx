import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Foodle from "./pages/Foodle";
import Home from "./pages/Home";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/foodle" element={<Foodle />} />
      </Routes>
    </Router>
  );
};

export default App;
