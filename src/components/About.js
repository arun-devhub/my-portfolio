import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <p className="section-label">Who I Am</p>
      <h2 className="section-title">About <span>Me</span></h2>

      <div className="about-card">
        <div className="about-text">
          <p>
            I am a <strong>Frontend Developer</strong> with a Computer Science background and hands-on experience in building responsive web applications using HTML, CSS, and JavaScript. I am currently learning React.js and the MERN stack to develop modern and scalable web applications.
          </p>
          <p>
            I have built projects such as a <strong>Movie Search App</strong> using API integration and a <strong>To-Do List application</strong> using JavaScript DOM manipulation. I actively practice coding and publish my projects on GitHub to improve my development skills.
          </p>
          <p>
            I worked as a <strong>Process Associate at TCS</strong> where I developed strong problem-solving, attention to detail, and teamwork skills. I am now seeking an opportunity to start my career as a <strong>Frontend Developer</strong> and contribute to building user-friendly web applications.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-box">
            <div className="stat-number">CS</div>
            <div className="stat-label">Graduate</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">TCS</div>
            <div className="stat-label">Work Experience</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">5+</div>
            <div className="stat-label">Projects Built</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">MERN</div>
            <div className="stat-label">Stack Learning</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
