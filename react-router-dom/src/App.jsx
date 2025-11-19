import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./home";
import About from "./about"
import Contact from "./contact";

export default function App() {
  return (
    <div>
      <h1>WELCOME TO REACT ROUTING</h1>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
