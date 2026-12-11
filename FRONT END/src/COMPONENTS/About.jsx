import profileImage from '../assets/sanjeevi-profile.webp';

const coreSkills = [
  { name: 'React.js', short: 'Re' },
  { name: 'JavaScript', short: 'JS' },
  { name: 'HTML5', short: '5' },
  { name: 'CSS3', short: '3' },
  { name: 'Node.js', short: 'Node' },
  { name: 'Python', short: 'Py' },
  { name: 'PostgreSQL', short: 'SQL' },
  { name: 'FastAPI', short: 'API' },
  { name: 'Docker', short: 'Doc' },
  { name: 'Git / GitHub', short: 'Git' }
];

const About = () => {
  return (
    <section id="about" className="about-section-new">
      <div className="about-header-banner">
        <h2 className="about-banner-title">ABOUT</h2>
      </div>

      <div className="about-content-wrapper">
        {/* Main Info Card */}
        <div className="about-main-card">
          <div className="about-image-container">
            <img src={profileImage} alt="Sanjeevi Kumar Profile" className="profile-image" />
          </div>
          <div className="about-text-content">
            <p className="about-detailed-text">
              I am a passionate <span className="text-highlight">Full Stack Developer and Artificial Intelligence &amp; Data Science graduate</span> with a strong interest in building modern, scalable, and user-friendly web applications. I have hands-on experience in developing responsive websites and full-stack applications through freelance work, personal projects, and academic projects. My technical skills include <span className="text-highlight">React.js, JavaScript, HTML5, CSS3, Node.js, Python, SQL, and REST API integration</span>. Through freelance projects, I have developed customized websites, interactive wedding invitation platforms, and responsive user interfaces tailored to client requirements. I have also worked on an academic project involving <span className="text-highlight">Emergency Room Overcrowding Prediction</span> using Python, Machine Learning, FastAPI, Kafka, Redis, and Docker. I enjoy solving real-world problems, developing efficient backend functionalities, integrating APIs, and exploring AI-powered solutions. I am committed to continuous learning, writing clean code, and transforming innovative ideas into practical digital products while growing as a Full Stack Developer and AI-focused Software Engineer.
            </p>
            <a
              href="/Sanjeevi_Kumar_J_Resume_Web_developer.pdf"
              download="Sanjeevi_Kumar_J_Resume_Web_developer.pdf"
              className="resume-btn"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v6h6v10H6z"/>
                <path d="M11 16.5l3.5-3.5H12v-4h-2v4H8.5L11 16.5z"/>
              </svg>
              Download Resume
            </a>
          </div>
        </div>

        {/* Bottom Cards Grid */}
        <div className="about-bottom-grid">
          <div className="skills-card">
            <h3 className="skills-title">Skills</h3>
            <div className="skills-icons">
              {coreSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="skill-icon skill-badge-item"
                  title={skill.name}
                >
                  <span className="skill-badge-short">
                    {skill.short}
                  </span>
                  <span className="skill-badge-label">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="socials-card-new">
            <a
              href="https://github.com/sanjeevikumar962004work"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="mailto:sanjeevikumar962004@gmail.com"
              className="social-link"
              aria-label="Email"
              title="Mail"
            >
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/sanjeevi-kumar-9b0941417/"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
