import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import PyroShield from "./pages/PyroShield"; // Project pages
import Contact from "./pages/Contact";
import Arcade from "./pages/Arcade";
import QueenSpotter from "./pages/QueenSpotter";
import Gallery from "./pages/Gallery";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/pyroshield" element={<PyroShield />} />
          <Route path="/arcade" element={<Arcade />} />
          <Route path="/arcade/queen-spotter" element={<QueenSpotter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
