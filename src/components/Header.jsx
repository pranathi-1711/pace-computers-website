import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react';
import siteData from '../content/site.json';
import { BrandMark } from './BrandMark';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/facilities-gallery', label: 'Facilities & Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__links">
            <span className="utility-bar__item">
              <MapPin size={14} aria-hidden="true" />
              <span>
                {siteData.address.city}, {siteData.address.state} · Est. {siteData.established}
              </span>
            </span>
          </div>
          <div className="utility-bar__links">
            <a href={`tel:${siteData.phoneRaw}`} className="utility-bar__item">
              <Phone size={14} aria-hidden="true" />
              <span>{siteData.phoneDisplay}</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-bar__item"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" aria-label={`${siteData.displayName} Home`}>
            <BrandMark />
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-desktop__link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="btn btn--primary btn--sm header-cta">
            Enquire Now
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-mobile__link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="nav-mobile__actions">
              <a href={`tel:${siteData.phoneRaw}`} className="btn btn--outline btn--block">
                <Phone size={16} aria-hidden="true" />
                Call {siteData.phoneDisplay}
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp btn--block"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
