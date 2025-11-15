import React from "react";
import "./i18n";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Customize from "./pages/Customize";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="w-full h-screen overflow-hidden bg-black text-white">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/customize" element={<Customize />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
