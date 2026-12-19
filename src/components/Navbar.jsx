import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const EXPLORE_LINKS = [
  { to: '/cars', label: 'All Cars' },
  { to: '/car-finder', label: 'Car Finder Quiz' },
  { to: '/brands', label: 'Brands' },
  { to: '/compare', label: 'Compare Cars' },
];

const MORE_LINKS = [
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/recently-viewed', label: 'Recently Viewed' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

// Pages that belong to each dropdown, so the dropdown title can show as "active".
const EXPLORE_SECTION = [
  ...EXPLORE_LINKS.map((l) => l.to),
  '/car-details',
  '/audi-rs7',
  '/hyundai-creta',
  '/mahindra-thar',
  '/mercedes-c-class',
  '/porsche-911',
  '/tesla-model-s',
  '/toyota-fortuner',
  '/search-results',
];
const MORE_SECTION = MORE_LINKS.map((l) => l.to);

function Dropdown({ title, to = '#', active, links }) {
  // Close the hover menu as soon as a link is clicked, re-arm it once the pointer leaves.
  const [dismissed, setDismissed] = useState(false);

  return (
    <div
      className={`dropdown${active ? ' active' : ''}${dismissed ? ' is-dismissed' : ''}`}
      onMouseLeave={() => setDismissed(false)}
    >
      {to === '#' ? (
        <span className="dropdown-title" tabIndex={0}>
          {title} <span>▾</span>
        </span>
      ) : (
        <Link to={to} className="dropdown-title" onClick={() => setDismissed(true)}>
          {title} <span>▾</span>
        </Link>
      )}
      <div className="dropdown-menu">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={() => setDismissed(true)}>
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          VELO<span>CIA</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>

          <Dropdown
            title="Explore Cars"
            to="/cars"
            links={EXPLORE_LINKS}
            active={EXPLORE_SECTION.includes(pathname)}
          />

          <div className="mobile-hide">
            <Dropdown title="More" links={MORE_LINKS} active={MORE_SECTION.includes(pathname)} />
          </div>

          <NavLink to="/login" className="mobile-hide">
            Login
          </NavLink>
        </nav>

        <Link to="/test-drive" className="btn btn-primary desktop-only">
          Book a Test Drive
        </Link>
      </div>

      {/* Mobile menu: pure CSS checkbox toggle, state kept in React so it closes on navigation */}
      <input
        type="checkbox"
        id="menuCheckbox"
        className="menu-checkbox"
        checked={menuOpen}
        onChange={(e) => setMenuOpen(e.target.checked)}
      />
      <label htmlFor="menuCheckbox" className="hamburger" aria-label="Toggle menu">
        <div></div>
        <div></div>
        <div></div>
      </label>

      <div className="mobile-menu">
        {MORE_LINKS.map((link) => (
          <NavLink key={link.to} to={link.to}>
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/test-drive">Book a Test Drive</NavLink>
        <NavLink to="/login">Login / Sign Up</NavLink>
      </div>
    </header>
  );
}
