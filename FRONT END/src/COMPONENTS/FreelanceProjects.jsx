import ithazhiniImg from '../assets/ithazhini-invitation.webp';
import deepakVijiImg from '../assets/deepak-viji-invitation.webp';

const freelanceInvitations = [
  {
    id: 'ithazhini',
    title: 'Ithazhini Ear Piercing Ceremony',
    subtitle: 'Interactive Ceremony E-Invitation',
    tech: ['React.js', 'CSS3', 'Responsive UI', 'Netlify'],
    description:
      'Custom animated tap-to-open ceremony platform tailored for mobile and desktop guests with event timeline and venue details.',
    url: 'https://idhalzhini-earpeicing-invitation.netlify.app/',
    image: ithazhiniImg,
    alt: 'Ithazhini Ear Piercing Ceremony E-Invitation Preview'
  },
  {
    id: 'deepak-viji',
    title: 'Deepak weds Vijayalakshmi',
    subtitle: 'Interactive Wedding E-Invitation',
    tech: ['React.js', 'JavaScript', 'HTML5', 'Netlify'],
    description:
      'Bespoke interactive envelope-opening wedding invitation featuring couple story, photo gallery, and interactive venue navigation.',
    url: 'https://deepakvijiinvitation.netlify.app/',
    image: deepakVijiImg,
    alt: 'Deepak weds Vijayalakshmi Wedding E-Invitation Preview'
  }
];

const FreelanceProjects = () => {
  return (
    <section id="freelance-projects" className="freelance-section">
      <div className="freelance-header">
        <div>
          <span className="section-eyebrow">CLIENT WORK &amp; E-INVITATIONS</span>
          <h2 className="freelance-title">FREELANCE PROJECTS</h2>
        </div>
        <p className="freelance-subtitle">
          Touch or click any preview card below to experience the live interactive invitation platforms.
        </p>
      </div>

      <div className="invitation-cards-grid">
        {freelanceInvitations.map((invite) => (
          <a
            key={invite.id}
            href={invite.url}
            target="_blank"
            rel="noreferrer"
            className="invitation-touch-card"
          >
            <div className="invitation-image-wrap">
              <img
                src={invite.image}
                alt={invite.alt}
                className="invitation-preview-img"
              />
              <div className="invitation-image-overlay">
                <span className="invitation-visit-pill">
                  Touch &amp; Open Live Site ↗
                </span>
              </div>
            </div>
            <div className="invitation-card-body">
              <div className="invitation-card-meta">
                <h3 className="invitation-card-title">{invite.title}</h3>
                <p className="invitation-card-sub">{invite.subtitle}</p>
              </div>
              <p className="invitation-card-desc">{invite.description}</p>
              <div className="project-tech-stack">
                {invite.tech.map((t) => (
                  <span key={t} className="project-tech-badge">
                    {t}
                  </span>
                ))}
              </div>
              <span className="invitation-url-text">{invite.url}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default FreelanceProjects;
