import React from 'react';
import { Link } from 'react-router-dom';
import { Info, ArrowRight, Monitor, Award, BookOpen, Laptop } from 'lucide-react';
import siteData from '../content/site.json';
import pagesData from '../content/pages.json';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';

const APPROACH_ICONS = [BookOpen, Monitor, Laptop, Award];

export function AboutPage() {
  const about = pagesData.about;

  return (
    <>
      <SeoHead
        title={`About Us | ${siteData.displayName} — Established ${siteData.established}`}
        description={`Learn about ${siteData.officialName}, established in ${siteData.established} by ${siteData.founder} in Pithapuram, Andhra Pradesh.`}
      />

      <PageHeader
        eyebrow={`Established ${siteData.established}`}
        title={about.heading}
        lead={about.subheading}
        breadcrumbLabel="About Us"
      />

      {/* History & Facts */}
      <section className="section section--ivory">
        <div className="container split">
          <div>
            <SectionHeading eyebrow="Institute History" title={about.historyTitle} />
            {about.historyParagraphs.map((paragraph, idx) => (
              <p key={idx} style={{ fontSize: '1.05rem', color: 'var(--color-text)' }}>
                {paragraph}
              </p>
            ))}

            <div className="notice" style={{ marginTop: '1.75rem' }}>
              <Info size={19} aria-hidden="true" />
              <span>{about.honestyNote}</span>
            </div>
          </div>

          <aside className="facts-panel" aria-label="Official institute details">
            <h3>Official Details</h3>
            <span className="gold-rule" aria-hidden="true" />
            <dl className="facts-list">
              <div className="facts-list__row">
                <dt className="facts-list__dt">Official Name</dt>
                <dd className="facts-list__dd">{siteData.officialName}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Display Name</dt>
                <dd className="facts-list__dd">{siteData.displayName}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Established</dt>
                <dd className="facts-list__dd">{siteData.established}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Founder / Instructor</dt>
                <dd className="facts-list__dd">{siteData.founder}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Certification</dt>
                <dd className="facts-list__dd">{siteData.certification}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Training Modes</dt>
                <dd className="facts-list__dd">{siteData.trainingModes}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Facilities</dt>
                <dd className="facts-list__dd">{siteData.facilities}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Placement Assistance</dt>
                <dd className="facts-list__dd">{siteData.placementAssistance}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Batch Timings / Fees / Duration</dt>
                <dd className="facts-list__dd">{siteData.feesNote}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Founder Section */}
      <section className="section section--white">
        <div className="container container--narrow" style={{ textAlign: 'center' }}>
          <SectionHeading
            eyebrow="Leadership"
            title={siteData.founder}
            subtitle={siteData.founderRole}
            align="center"
          />
          <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: 'var(--color-text)' }}>
            {about.founderBio}
          </p>
        </div>
      </section>

      {/* Training Approach */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Methodology"
            title={about.approachTitle}
            subtitle="Structured instruction designed for clear understanding and steady progress."
            align="center"
          />

          <div className="cards-grid cards-grid--2">
            {about.approachPoints.map((point, index) => {
              const Icon = APPROACH_ICONS[index % APPROACH_ICONS.length];
              return (
                <div className="feature-card" key={point.title}>
                  <div className="feature-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              );
            })}
          </div>

          <div className="section-cta-row">
            <Link to="/courses" className="btn btn--primary btn--lg">
              Browse Available Courses
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
