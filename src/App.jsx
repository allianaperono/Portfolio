import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProjectDetail from "./components/ProjectDetail";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <BrowserRouter basename="/Portfolio">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="space-y-[3vw] px-[2vw] pb-16 pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:section" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}
