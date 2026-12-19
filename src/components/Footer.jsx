import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from './icons.jsx';

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/', Icon: YoutubeIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', Icon: XIcon },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="logo">
            VELO<span>CIA</span>
          </div>
          <p>The showroom, reimagined online. Compare, shortlist and get ready to drive.</p>
          <form className="newsletter" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder={subscribed ? 'Thanks for subscribing!' : 'Your email address'}
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-outline">
              Subscribe
            </button>
          </form>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/#launches">New Launches</Link>
          <Link to="/#featured">Featured Cars</Link>
          <Link to="/#brands">Popular Brands</Link>
          <Link to="/#poll">Poll</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Dealer Login</a>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <a href="tel:+911234567890">+91 12345 67890</a>
          <a href="mailto:hello@velocia.example">hello@velocia.example</a>
          <div className="social-row">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 VELOCIA. Built as a student project.</p>
        <p>Privacy · Terms · Sitemap</p>
      </div>
    </footer>
  );
}
