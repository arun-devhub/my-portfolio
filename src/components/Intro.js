import "./Intro.css";

function Intro() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-badge">
        <span></span>
        Available for work
      </div>

      <h1 className="hero-title">
        Hi, I'm <span className="name">Arun Kumar</span>
      </h1>

      <p className="hero-subtitle">
        <span className="typed">Frontend Developer</span> &amp; React Specialist
      </p>

      <div className="hero-buttons">
        <button className="btn-primary" onClick={() => scrollTo("projects")}>
          View Projects ✦
        </button>
        <button className="btn-secondary" onClick={() => scrollTo("contact")}>
          Get In Touch
        </button>
      </div>

      <div className="hero-scroll">↓ scroll</div>
    </section>
  );
}

export default Intro;
