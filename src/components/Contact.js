import "./Contact.css";

function Contact() {
  return (
    <>
      <section id="contact" className="contact-section">
        <p className="section-label">Let's Talk</p>
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <p className="contact-subtitle">
          I'm currently open to new opportunities. Whether you have a question,
          a project in mind, or just want to say hi — my inbox is always open!
        </p>

        <div className="contact-card">
          <div className="contact-items">
            <a
              href="mailto:mr2.arun.ar2022@gmail.com"
              className="contact-item"
            >
              <div className="contact-item-icon">📧</div>
              <div>
                <div className="contact-item-label">Email</div>
                <div className="contact-item-value">mr2.arun.ar2022@gmail.com</div>
              </div>
            </a>

            <a
              href="https://github.com/arun-devhub"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <div className="contact-item-icon">🐙</div>
              <div>
                <div className="contact-item-label">GitHub</div>
                <div className="contact-item-value">github.com/arun-devhub</div>
              </div>
            </a>
          </div>

          <a
            href="mailto:mr2.arun.ar2022@gmail.com"
            className="contact-cta"
          >
            Say Hello ✦
          </a>
        </div>
      </section>

      <footer className="footer">
        Built with ❤️ by <span>Arun Kumar</span> · 2026
      </footer>
    </>
  );
}

export default Contact;
