import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Award, Monitor } from 'lucide-react';
import siteData from '../content/site.json';
import coursesData from '../content/courses.json';
import { BrandMark } from './BrandMark';
import { withBaseUrl } from '../utils/assetUrl';

export function Footer() {
  const visibleCourses = (coursesData.courses || []).filter((c) => c.visible !== false);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label={`${siteData.displayName} Home`}>
              <BrandMark light />
            </Link>
            <p className="footer__desc">
              {siteData.officialName} — established in {siteData.established} by{' '}
              {siteData.founder}. Offering online and offline computer training with IIET
              certification in Pithapuram, Andhra Pradesh.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/facilities-gallery">Facilities &amp; Gallery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Courses</h3>
            <ul className="footer__links">
              {visibleCourses.slice(0, 8).map((course) => (
                <li key={course.id}>
                  <Link to={`/courses#${course.id}`}>{course.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact Details</h3>
            <div className="footer__contact-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{siteData.address.full}</span>
            </div>
            <div className="footer__contact-item">
              <Phone size={17} aria-hidden="true" />
              <a href={`tel:${siteData.phoneRaw}`}>{siteData.phoneDisplay}</a>
            </div>
            <div className="footer__contact-item">
              <Award size={17} aria-hidden="true" />
              <span>{siteData.certification}</span>
            </div>
            <div className="footer__contact-item">
              <Monitor size={17} aria-hidden="true" />
              <span>Training: {siteData.trainingModes}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <span>
            © {year} {siteData.officialName} ({siteData.displayName}). Est. {siteData.established}.
          </span>
          <a href={withBaseUrl('/admin/')} className="footer-bottom__admin">
            Admin CMS
          </a>
        </div>
      </div>
    </footer>
  );
}
