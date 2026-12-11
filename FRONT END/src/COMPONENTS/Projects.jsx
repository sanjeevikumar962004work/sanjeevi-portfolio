import { useState, useEffect } from 'react';
import erPredictionImg from '../assets/project-er-prediction.webp';
import deepakVijiImg from '../assets/deepak-viji-invitation.webp';
import sweetyImg from '../assets/project-sweety.webp';
import lostFoundImg from '../assets/project-lost-found.webp';

const projectsData = [
  {
    id: 1,
    title: 'Emergency Room Overcrowding Prediction System',
    category: 'ML & Real-Time Streaming',
    image: erPredictionImg,
    imageAlt: 'Emergency Room Overcrowding Prediction System Dashboard',
    techStack: [
      'Python',
      'FastAPI',
      'Apache Kafka',
      'Redis',
      'Docker',
      'XGBoost',
      'Random Forest',
      'Prophet'
    ],
    highlights: [
      'Built an ML application to predict emergency room overcrowding from historical and time-series data.',
      'Implemented Random Forest, XGBoost, Prophet and Isolation Forest for forecasting and anomaly detection.',
      'Developed FastAPI services with Kafka and Redis streaming; containerized using Docker Compose.'
    ]
  },
  {
    id: 2,
    title: 'Wedding & Ceremony E-Invitation Websites',
    category: 'Freelance Interactive Platforms',
    image: deepakVijiImg,
    imageAlt: 'Wedding and Ceremony E-Invitation Platforms',
    isEInvitation: true,
    techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Netlify'],
    highlights: [
      'Developed responsive, interactive invitation sites with reusable React components; deployed on Netlify.',
      'Built mobile, tablet and desktop layouts for event details, galleries and venue location.'
    ]
  },
  {
    id: 3,
    title: 'Sweety – Full Stack Web Application',
    category: 'Full Stack Engineering',
    image: sweetyImg,
    imageAlt: 'Sweety Full Stack Web Application UI',
    techStack: ['React.js', 'Node.js', 'JavaScript', 'REST APIs', 'PostgreSQL'],
    highlights: [
      'Built a full-stack app with user registration and login, integrating React components with REST APIs.',
      'Configured PostgreSQL persistence to retain user data across sessions.'
    ]
  },
  {
    id: 4,
    title: 'Lost and Found Management Website',
    category: 'Responsive Web App',
    image: lostFoundImg,
    imageAlt: 'Campus Lost and Found Management Website UI',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Developed a responsive campus Lost and Found system for reporting and retrieving items.'
    ]
  }
];

const Projects = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % projectsData.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? projectsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % projectsData.length);
  };

  const scrollToFreelance = (e) => {
    e.preventDefault();
    const el = document.getElementById('freelance-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="projects"
      className="projects-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="projects-header">
        <div>
          <span className="section-eyebrow">SELECTED WORK</span>
          <h2 className="projects-title">PROJECTS</h2>
        </div>
        <div className="projects-header-actions">
          <div className="slider-controls">
            <button
              type="button"
              className="slider-nav-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              ←
            </button>
            <span className="slider-counter">
              {String(activeSlide + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="slider-nav-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              →
            </button>
          </div>
          <a
            href="https://github.com/sanjeevikumar962004work"
            target="_blank"
            rel="noreferrer"
            className="see-all-link"
          >
            GitHub <span className="arrow">→</span>
          </a>
        </div>
      </div>

      {/* Animated Project Carousel */}
      <div className="projects-slider-viewport">
        <div
          className="projects-slider-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {projectsData.map((project, idx) => (
            <div key={project.id} className="project-slide">
              <div className="project-card-modern">
                <div className="project-media-wrap">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-cover-img"
                  />
                </div>

                <div className="project-content-col">
                  <div className="project-card-top-row">
                    <span className="project-index-pill">0{idx + 1}</span>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <h3 className="project-card-title">{project.title}</h3>

                  <div className="project-tech-stack">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="project-tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="project-highlights">
                    {project.highlights.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>

                  {project.isEInvitation && (
                    <a
                      href="#freelance-projects"
                      onClick={scrollToFreelance}
                      className="project-touch-cta"
                    >
                      <span>View Freelance E-Invitations</span>
                      <span>↓</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Slide Tabs */}
      <div className="project-tabs-bar">
        {projectsData.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            className={`project-tab-pill ${activeSlide === idx ? 'active' : ''}`}
            onClick={() => setActiveSlide(idx)}
          >
            <span className="tab-num">0{idx + 1}</span>
            <span className="tab-label">{project.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Projects;
