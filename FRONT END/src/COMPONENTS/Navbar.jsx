import { useState, useEffect } from 'react';
import profileImage from '../assets/sanjeevi-profile.webp';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Freelance', href: '#freelance-projects', id: 'freelance-projects' },
    { name: 'Feedbacks', href: '#feedbacks', id: 'feedbacks' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveSection(item.name.toLowerCase());
    setIsOpen(false);
    const targetElement = document.querySelector(item.href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'freelance-projects', 'feedbacks', 'contact'];
      const scrollPosition = window.scrollY + 180; // Offset for sticky navbar

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock both html & body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header className="navbar-wrapper">
        <nav className="navbar" aria-label="Main Navigation">
          <a
            href="#home"
            className="nav-brand"
            onClick={(e) => handleNavClick(e, navItems[0])}
            aria-label="Sanjeevi Kumar Home"
          >
            <img src={profileImage} alt="Sanjeevi Kumar" className="nav-brand-avatar" />
            <span className="nav-brand-text">SK</span>
          </a>

          <button 
            className={`hamburger ${isOpen ? 'is-open' : ''}`} 
            onClick={toggleMenu} 
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <span className={`hamburger-bar ${isOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${isOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${isOpen ? 'open' : ''}`}></span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="nav-links-desktop">
            {navItems.map((item) => {
              const isCurrentActive =
                activeSection === item.name.toLowerCase() ||
                activeSection === item.id;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`nav-link ${isCurrentActive ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  <span className="nav-link-text">{item.name}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Backdrop & Panel rendered outside sticky header */}
      <div 
        className={`nav-overlay ${isOpen ? 'visible' : ''}`} 
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside className={`nav-links ${isOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
        <div className="nav-drawer-header">
          <a
            href="#home"
            className="nav-drawer-brand"
            onClick={(e) => handleNavClick(e, navItems[0])}
          >
            <img src={profileImage} alt="Sanjeevi Kumar" className="nav-brand-avatar" />
            <div className="nav-drawer-brand-info">
              <span className="nav-brand-text">SK</span>
              <span className="nav-drawer-role">Full Stack &amp; AI</span>
            </div>
          </a>

          <button
            type="button"
            className="nav-drawer-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <div className="nav-drawer-list">
          {navItems.map((item) => {
            const isCurrentActive =
              activeSection === item.name.toLowerCase() ||
              activeSection === item.id;

            return (
              <a
                key={item.name}
                href={item.href}
                className={`nav-link ${isCurrentActive ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item)}
              >
                <span className="nav-link-text">{item.name}</span>
              </a>
            );
          })}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
