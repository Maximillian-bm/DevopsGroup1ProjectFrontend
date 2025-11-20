import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import GameHub from "./pages/GameHub";
import Layout from "./layout/Layout";
import ImgGuess from "./pages/ImgGuess";
import Footdle from "./pages/Footdle.tsx";
import TransferPage from "./pages/TransferPage.tsx";
import HigherLower from "./pages/HigherLower.tsx";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="gameHub" element={<GameHub/>}/>
          <Route path="foodle" element={<Footdle />} />
          <Route path="imgGuess" element={<ImgGuess />} />
          <Route path="transfer" element={<TransferPage />} />
          <Route path="higherLower" element={<HigherLower/>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
