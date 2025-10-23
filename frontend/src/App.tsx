import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Foodle from "./pages/Foodle";
import Home from "./pages/Home";
import GameHub from "./pages/GameHub";
import Layout from "./layout/Layout";
import ImgGuess from "./pages/ImgGuess";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="foodle" element={<Foodle />} />
          <Route path="gameHub" element={<GameHub />} />
          <Route path="imgGuess" element={<ImgGuess />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
