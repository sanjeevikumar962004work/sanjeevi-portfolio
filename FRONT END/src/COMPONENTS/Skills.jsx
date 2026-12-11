import { useState } from 'react';

const skillCategories = [
  {
    category: 'Frontend Development',
    tag: 'UI & Architecture',
    skills: [
      'React.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'Component-Based UI Development',
      'Reusable UI Components',
      'Cross-Browser Compatibility'
    ]
  },
  {
    category: 'Backend Development',
    tag: 'APIs & Logic',
    skills: [
      'Node.js',
      'REST API Development',
      'API Integration',
      'CRUD Operations',
      'JSON'
    ]
  },
  {
    category: 'Database Management',
    tag: 'Data Layer',
    skills: ['SQL', 'PostgreSQL', 'Database Operations']
  },
  {
    category: 'Full Stack Development',
    tag: 'End-to-End',
    skills: [
      'End-to-End Web Application Development',
      'Frontend–Backend Integration',
      'Client–Server Architecture',
      'Website Deployment'
    ]
  },
  {
    category: 'Programming Languages',
    tag: 'Core Languages',
    skills: ['JavaScript', 'Python', 'Java']
  },
  {
    category: 'Cloud & Deployment',
    tag: 'Hosting & Ops',
    skills: ['AWS', 'Netlify', 'Vercel']
  },
  {
    category: 'Tools & Development Practices',
    tag: 'Engineering',
    skills: [
      'Git',
      'GitHub',
      'Unit Testing',
      'Debugging',
      'Performance Optimization',
      'Requirement Analysis'
    ]
  },
  {
    category: 'AI & Modern Development',
    tag: 'AI Workflow',
    skills: [
      'AI-Assisted Development',
      'Prompt Engineering',
      'AI Tools for Code Generation',
      'Debugging and Code Review',
      'Rapid Prototyping',
      'Technical Documentation',
      'Learning New Technologies'
    ]
  }
];

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? skillCategories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === skillCategories.length - 1 ? 0 : prev + 1));
  };

  const activeCategory = skillCategories[activeIndex];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-header-modern">
        <div>
          <span className="section-eyebrow">CAPABILITIES &amp; STACK</span>
          <h2 className="skills-section-title">TECHNICAL SKILLS</h2>
        </div>

        <div className="slider-controls">
          <button
            type="button"
            className="slider-nav-btn"
            onClick={handlePrev}
            aria-label="Previous skill category"
          >
            ←
          </button>
          <span className="slider-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(skillCategories.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="slider-nav-btn"
            onClick={handleNext}
            aria-label="Next skill category"
          >
            →
          </button>
        </div>
      </div>

      {/* Interactive Category Tabs */}
      <div className="skills-tabs-scroll" role="tablist" aria-label="Skill categories">
        {skillCategories.map((group, idx) => (
          <button
            key={group.category}
            type="button"
            role="tab"
            aria-selected={activeIndex === idx}
            className={`skills-tab-btn ${activeIndex === idx ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            {group.category}
          </button>
        ))}
      </div>

      {/* Animated Sliding Showcase Card */}
      <div className="skills-slider-viewport">
        <div
          className="skills-slider-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {skillCategories.map((group) => (
            <div key={group.category} className="skills-slide">
              <div className="skills-slide-card">
                <div className="skills-slide-top">
                  <span className="skills-slide-badge">{group.tag}</span>
                  <h3 className="skills-slide-title">{group.category}</h3>
                </div>
                <div className="skill-tags-modern">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-tag-modern">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Dots */}
      <div className="slider-dots">
        {skillCategories.map((group, idx) => (
          <button
            key={group.category}
            type="button"
            className={`slider-dot ${activeIndex === idx ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Select ${group.category}`}
          />
        ))}
      </div>

      {/* Screen-reader friendly summary of active category */}
      <span className="sr-only">{activeCategory.category}</span>
    </section>
  );
};

export default Skills;
