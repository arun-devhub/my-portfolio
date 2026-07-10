import "./Projects.css";

const projects = [
  {
    icon: "🎬",
    title: "Movie Search App",
    desc: "A React application that fetches and displays movies using the OMDb API. Features real-time search, movie details, and a responsive card grid layout.",
    tags: ["React", "REST API", "CSS3"],
    github: "https://github.com/arun-devhub/react-movie-search-app",
    demo: "https://react-movie-search-app.vercel.app",
  },
  {
    icon: "✅",
    title: "To-Do List App",
    desc: "A clean task management app built with HTML, CSS, and JavaScript. Supports adding, completing, and deleting tasks with localStorage persistence.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/arun-devhub/To-Do-s-App",
    demo: "https://github.com/arun-devhub/To-Do-s-App",
  },
  {
    icon: "🌐",
    title: "Portfolio Website",
    desc: "This very portfolio — built with React. Features a modern dark UI with glassmorphism components, smooth scroll navigation, and responsive design.",
    tags: ["React", "CSS3", "Responsive"],
    github: "https://github.com/arun-devhub/my-portfolio",
    demo: "https://arun-dev-dun.vercel.app/",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <p className="section-label">What I've Built</p>
      <h2 className="section-title">My <span>Projects</span></h2>

      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.title} className="project-card">
            <div className="project-icon">{p.icon}</div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((t) => <span key={t} className="project-tag">{t}</span>)}
            </div>
            <div className="project-links">
              <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                🐙 GitHub
              </a>
              <a href={p.demo} target="_blank" rel="noreferrer" className="project-link">
                🔗 Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
