import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Award,
  Monitor,
  Laptop,
  ArrowRight,
  Phone,
  MessageCircle,
  BookOpen,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import siteData from '../content/site.json';
import pagesData from '../content/pages.json';
import coursesData from '../content/courses.json';
import galleryData from '../content/gallery.json';
import { SeoHead } from '../components/SeoHead';
import { SectionHeading } from '../components/SectionHeading';
import { CourseCard } from '../components/CourseCard';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { withBaseUrl } from '../utils/assetUrl';

export function HomePage() {
  const home = pagesData.home;
  const visibleCourses = (coursesData.courses || []).filter((c) => c.visible !== false);
  const popularCourses = visibleCourses.filter((c) => c.popular);
  const featuredCourses = popularCourses.length >= 4 ? popularCourses.slice(0, 4) : visibleCourses.slice(0, 4);
  const classroomItem =
    (galleryData.items || []).find((item) => item.id === 'classroom-session') ||
    galleryData.items?.[0];

  return (
    <>
      <SeoHead
        title={`${siteData.displayName} | Computer Education Institute in Pithapuram (Est. ${siteData.established})`}
        description={`${siteData.officialName}, established in ${siteData.established} in Pithapuram, Andhra Pradesh. Practical online and offline training with IIET certification in C Language, Java, Python, SQL, DCA, PGDCA, Power BI, and Tally.`}
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="hero__eyebrow">{home.eyebrow}</div>
            <h1 className="hero__title">{home.heroHeading}</h1>
            <p className="hero__subtitle">{home.heroSubheading}</p>
            <div className="hero__actions">
              <Link to="/courses" className="btn btn--gold btn--lg">
                Explore Courses
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-light btn--lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <div className="hero__media-frame">
            <img
              src={withBaseUrl(siteData.heroImage)}
              alt={siteData.heroImageAlt}
              loading="eager"
            />
            <div className="hero__media-caption">
              <span>{siteData.officialName}</span>
              <span>Est. {siteData.established}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Highlights Strip */}
      <section className="highlights-strip" aria-label="Institute highlights">
        <div className="container highlights-grid">
          <div className="highlight-item">
            <Calendar size={24} className="highlight-item__icon" aria-hidden="true" />
            <div>
              <div className="highlight-item__label">Established</div>
              <div className="highlight-item__value">Since {siteData.established}</div>
            </div>
          </div>
          <div className="highlight-item">
            <Award size={24} className="highlight-item__icon" aria-hidden="true" />
            <div>
              <div className="highlight-item__label">Certification</div>
              <div className="highlight-item__value">IIET Certified Courses</div>
            </div>
          </div>
          <div className="highlight-item">
            <Monitor size={24} className="highlight-item__icon" aria-hidden="true" />
            <div>
              <div className="highlight-item__label">Training Mode</div>
              <div className="highlight-item__value">{siteData.trainingModes}</div>
            </div>
          </div>
          <div className="highlight-item">
            <Laptop size={24} className="highlight-item__icon" aria-hidden="true" />
            <div>
              <div className="highlight-item__label">Facility</div>
              <div className="highlight-item__value">Computer Laboratory</div>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Introduction */}
      <section className="section section--ivory">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="Welcome to PACE Computers"
              title={home.introHeading}
              subtitle={home.introBody}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/about" className="btn btn--primary">
                About the Institute
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/facilities-gallery" className="btn btn--outline">
                View Facilities
              </Link>
            </div>
          </div>

          <div className="facts-panel">
            <h3>Institute At a Glance</h3>
            <span className="gold-rule" aria-hidden="true" />
            <dl className="facts-list">
              <div className="facts-list__row">
                <dt className="facts-list__dt">Official Name</dt>
                <dd className="facts-list__dd">{siteData.officialName}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Founder &amp; Instructor</dt>
                <dd className="facts-list__dd">{siteData.founder}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Established</dt>
                <dd className="facts-list__dd">{siteData.established}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Location</dt>
                <dd className="facts-list__dd">{siteData.address.city}, {siteData.address.state} {siteData.address.postalCode}</dd>
              </div>
              <div className="facts-list__row">
                <dt className="facts-list__dt">Fees &amp; Duration</dt>
                <dd className="facts-list__dd">{siteData.feesNote}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="Academic Programs"
            title="Popular Courses"
            subtitle="Structured instruction with IIET certification across programming, diplomas, data tools, and accounting."
            align="center"
          />

          <div className="cards-grid cards-grid--4">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="section-cta-row">
            <Link to="/courses" className="btn btn--outline btn--lg">
              View All {visibleCourses.length} Courses
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose PACE */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Our Foundation"
            title="Why Choose PACE Computers"
            subtitle="Clear, straightforward computer education focused on practical understanding and reliable fundamentals."
            align="center"
          />

          <div className="cards-grid cards-grid--4">
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Calendar size={22} />
              </div>
              <h3>Established Since {siteData.established}</h3>
              <p>
                A long-standing computer education institute serving learners in Pithapuram, Andhra
                Pradesh with consistent instruction.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <UserCheck size={22} />
              </div>
              <h3>Direct Instructor Guidance</h3>
              <p>
                Led by Founder and Instructor {siteData.founder}, emphasizing methodical,
                easy-to-follow teaching across every batch.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Award size={22} />
              </div>
              <h3>IIET Certification</h3>
              <p>
                Every course offered at {siteData.officialName} includes IIET certification upon
                completion.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <BookOpen size={22} />
              </div>
              <h3>Online &amp; Offline Training</h3>
              <p>
                Attend classes in person at our Pithapuram premises or join online sessions based
                on your learning preference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Computer Laboratory & Certification Highlight */}
      <section className="section section--white">
        <div className="container split">
          <div className="split__frame split__frame--contain">
            {classroomItem && (
              <img
                src={withBaseUrl(classroomItem.image)}
                alt={classroomItem.alt || classroomItem.title}
                loading="lazy"
              />
            )}
          </div>

          <div>
            <SectionHeading
              eyebrow="Facilities & Certification"
              title="Dedicated Computer Laboratory & IIET Certified Training"
              subtitle="Offline learners benefit from hands-on practice inside our computer laboratory, paired with structured instruction and IIET certification across all programs."
            />
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.65rem', marginBottom: '1.75rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-gold-dark)', marginTop: '4px', flexShrink: 0 }} aria-hidden="true" />
                <span>Dedicated computer laboratory for practical classroom exercises</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-gold-dark)', marginTop: '4px', flexShrink: 0 }} aria-hidden="true" />
                <span>IIET certification provided for all eight institute courses</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-gold-dark)', marginTop: '4px', flexShrink: 0 }} aria-hidden="true" />
                <span>Both online and offline training options available</span>
              </li>
            </ul>
            <Link to="/facilities-gallery" className="btn btn--primary">
              Explore Facilities &amp; Gallery
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA Band */}
      <section className="section section--forest section--compact">
        <div className="container cta-band">
          <div style={{ maxWidth: '640px' }}>
            <span className="section-eyebrow section-eyebrow--light">Admissions &amp; Enquiries</span>
            <h2 style={{ marginTop: '0.35rem', marginBottom: '0.65rem' }}>{home.ctaHeading}</h2>
            <p style={{ color: '#DDD8CC', fontSize: '1.05rem', margin: 0 }}>{home.ctaBody}</p>
          </div>

          <div className="cta-band__actions">
            <a href={`tel:${siteData.phoneRaw}`} className="btn btn--gold btn--lg">
              <Phone size={18} aria-hidden="true" />
              Call {siteData.phoneDisplay}
            </a>
            <Link to="/contact" className="btn btn--outline-light btn--lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
