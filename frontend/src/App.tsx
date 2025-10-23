import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Foodle from "./pages/Foodle";
import Home from "./pages/Home";
import GameHub from "./pages/GameHub.tsx";
import MainMode from "./pages/MainMode.tsx";
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/foodle" element={<Foodle/>}/>
        <Route path="/game-hub" element={<GameHub/>}/>
        <Route path="/main_mode" element={<MainMode/>}/>
      </Routes>
    </Router>
  );
};

export default App;
