import React from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen } from 'lucide-react';
import siteData from '../content/site.json';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found | ${siteData.displayName}`}
        description="The page you requested could not be found."
      />
      <section className="section section--ivory" style={{ padding: '6rem 0' }}>
        <div className="container container--narrow" style={{ textAlign: 'center' }}>
          <span className="section-eyebrow">Error 404</span>
          <h1 style={{ marginTop: '0.5rem' }}>Page Not Found</h1>
          <span className="gold-rule gold-rule--center" aria-hidden="true" />
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            The page you are looking for does not exist or may have been moved. Please use the
            links below to return to {siteData.displayName}.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/" className="btn btn--primary">
              <Home size={16} aria-hidden="true" />
              Return Home
            </Link>
            <Link to="/courses" className="btn btn--outline">
              <BookOpen size={16} aria-hidden="true" />
              View Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
