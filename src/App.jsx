import { useState, useEffect } from "react";
import "./App.css";
import FirstLoader from "./components/FirstLoader";
import {  Routes, Route } from "react-router-dom";
import EasyLevel from "./components/EasyLevel";
import ToughLevel from "./components/BollyWood.jsx";
import Navbar from "./components/navbar";
import IndianMemes from "./components/IndianMemes.jsx";
import Sports from "./components/Sports.jsx";
import Fashion from "./components/Fashion.jsx";
import Gaming from "./components/Gamin.jsx";
import LifeStyle from "./components/LifeStyle.jsx";
import Tv from "./components/Tv.jsx";

function App() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showLoader) {
    return <FirstLoader />;
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<EasyLevel />} />
        <Route path="/tough" element={<ToughLevel />} />
        <Route path="/indianmemes" element={<IndianMemes />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/gaming" element={<Gaming />} />
        <Route path="/tvshows" element={<Tv />} />
        <Route path="/lifestyle" element={<LifeStyle />} />

      </Routes>
   </>
  );
}

export default App;
