import { useState } from 'react';
import profileImage from '../assets/sanjeevi-profile.webp';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message || 'Successfully subscribed!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to subscribe.');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('Network error. Is the backend running?');
    }
  };

  return (
    <footer className="footer-section" id="newsletter">
      <div className="footer-newsletter">
        <h3>Subscribe to my Newsletter</h3>
        <p>Get the latest updates on my projects and articles directly in your inbox.</p>
        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
            disabled={status === 'loading'}
          />
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        
        {message && (
          <p className={`newsletter-status-msg ${status === 'success' ? 'success' : 'error'}`}>
            {message}
          </p>
        )}
      </div>

      <div className="footer-container">
        <a href="#home" className="footer-brand" aria-label="Sanjeevi Kumar Home">
          <img src={profileImage} alt="Sanjeevi Kumar" className="footer-brand-avatar" />
          <span className="footer-brand-text">SK</span>
        </a>

        <div className="footer-right">
          <div className="footer-tagline">
            <p>Designing the <span className="highlight">extraordinary</span></p>
            <p>one <span className="highlight">pixel</span> at a time.</p>
          </div>
          <p className="footer-copyright">Portfolio v2.3 © 2026 Sanjeevi Kumar</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
