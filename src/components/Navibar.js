import { useEffect, useState } from "react";
import logo from "../logo.svg";
import "./Navibar.css";

function Navibar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a className="logo" href="#home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <img src={logo} alt="Arun.dev logo" className="logo-icon" />
        <span>Arun.dev</span>
      </a>
      <ul className="nav-links">
        <li onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</li>
        <li onClick={() => scrollTo("about")}>About</li>
        <li onClick={() => scrollTo("skills")}>Skills</li>
        <li onClick={() => scrollTo("projects")}>Projects</li>
        <li className="nav-cta" onClick={() => scrollTo("contact")}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navibar;
