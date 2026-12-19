import React, { useMemo, useState } from 'react';
import { Maximize2, Info, Monitor, Award, Users } from 'lucide-react';
import siteData from '../content/site.json';
import galleryData from '../content/gallery.json';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { Lightbox } from '../components/Lightbox';
import { withBaseUrl } from '../utils/assetUrl';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = galleryData.items || [];
  const hasPlaceholders = items.some((item) => item.isPlaceholder);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, [items]);

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SeoHead
        title={`Facilities & Gallery | ${siteData.displayName}`}
        description={`Explore the computer laboratory and learning facilities at ${siteData.officialName} in Pithapuram, Andhra Pradesh.`}
      />

      <PageHeader
        eyebrow="Learning Environment"
        title="Facilities & Gallery"
        lead={`A look at our ${siteData.facilities.toLowerCase()} and training environment in Pithapuram, Andhra Pradesh.`}
        breadcrumbLabel="Facilities & Gallery"
      />

      {/* Facilities Summary */}
      <section className="section section--white section--compact">
        <div className="container">
          <div className="cards-grid cards-grid--3">
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Monitor size={22} />
              </div>
              <h3>Computer Laboratory</h3>
              <p>
                Practical laboratory facility where offline learners reinforce programming, office
                applications, database, and accounting concepts.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Users size={22} />
              </div>
              <h3>Online &amp; Offline Sessions</h3>
              <p>
                Structured classes conducted both at our Pithapuram center and online for learner
                convenience.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Award size={22} />
              </div>
              <h3>IIET Certified Training</h3>
              <p>
                All eight courses offered at Pace Computer Institute carry IIET certification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Photographs"
            title="Institute Gallery"
            subtitle="Select any photograph to view it in full-screen lightbox view."
          />

          {hasPlaceholders && (
            <div className="notice" style={{ marginBottom: '2rem' }}>
              <Info size={19} aria-hidden="true" />
              <span>
                <strong>Photo Upload Ready:</strong> {galleryData.notice}
              </span>
            </div>
          )}

          {categories.length > 2 && (
            <div className="filter-bar" role="group" aria-label="Filter gallery images">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          <div className="gallery-grid">
            {filteredItems.map((item, idx) => (
              <figure key={item.id || idx} className="gallery-card" style={{ margin: 0 }}>
                <button
                  type="button"
                  className="gallery-card__trigger"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <img src={withBaseUrl(item.image)} alt={item.alt || item.title} loading="lazy" />
                  <span className="gallery-card__zoom" aria-hidden="true">
                    <Maximize2 size={16} />
                  </span>
                </button>
                <figcaption className="gallery-card__body">
                  {item.category && (
                    <span className="gallery-card__category">{item.category}</span>
                  )}
                  <h3 className="gallery-card__title">{item.title}</h3>
                  {item.caption && (
                    <p className="gallery-card__caption">{item.caption}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
