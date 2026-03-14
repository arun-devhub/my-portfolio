import "./Skills.css";

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
      { name: "JavaScript", icon: "⚡" },
      { name: "React", icon: "⚛️" },
    ],
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git", icon: "🔀" },
      { name: "GitHub", icon: "🐙" },
      { name: "VS Code", icon: "💻" },
      { name: "npm", icon: "📦" },
    ],
  },
  {
    category: "Currently Learning",
    skills: [
      { name: "TypeScript", icon: "🔷" },
      { name: "Next.js", icon: "▲" },
      { name: "Tailwind CSS", icon: "🌊" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <p className="section-label">What I Know</p>
      <h2 className="section-title">My <span>Skills</span></h2>

      <div className="skills-grid">
        {skillsData.map((cat) => (
          <div key={cat.category} className="skill-category">
            <div className="skill-category-title">{cat.category}</div>
            <div className="skill-tags">
              {cat.skills.map((skill) => (
                <span key={skill.name} className="skill-tag">
                  <span className="icon">{skill.icon}</span>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
