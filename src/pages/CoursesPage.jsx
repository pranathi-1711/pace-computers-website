import React, { useMemo, useState } from 'react';
import { Info, MessageCircle } from 'lucide-react';
import siteData from '../content/site.json';
import coursesData from '../content/courses.json';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { CourseCard } from '../components/CourseCard';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleCourses = useMemo(
    () => (coursesData.courses || []).filter((course) => course.visible !== false),
    []
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(visibleCourses.map((c) => c.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [visibleCourses]);

  const filteredCourses =
    selectedCategory === 'All'
      ? visibleCourses
      : visibleCourses.filter((c) => c.category === selectedCategory);

  return (
    <>
      <SeoHead
        title={`Courses | ${siteData.displayName} — Pithapuram`}
        description="Explore IIET certified courses at PACE Computers: C Language, Java, Python, SQL, DCA, PGDCA, Power BI, and Tally. Online and offline training in Pithapuram."
      />

      <PageHeader
        eyebrow="IIET Certified Programs"
        title="Courses Offered"
        lead={`Practical online and offline computer training with ${siteData.certification.toLowerCase()}. Contact us for batch timings, duration, and fee details.`}
        breadcrumbLabel="Courses"
      />

      <section className="section section--ivory">
        <div className="container">
          <div className="notice" style={{ marginBottom: '2rem' }}>
            <Info size={19} aria-hidden="true" />
            <span>
              <strong>Course Details:</strong> Fees, course duration, and batch timings are shared
              directly on enquiry. All courses include IIET certification. Placement assistance is
              not provided.
            </span>
          </div>

          {categories.length > 2 && (
            <div className="filter-bar" role="group" aria-label="Filter courses by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {filteredCourses.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem 0' }}>
              No courses are currently listed in this category.
            </p>
          ) : (
            <div className="cards-grid cards-grid--3">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--forest section--compact">
        <div className="container cta-band">
          <div>
            <h2 style={{ marginBottom: '0.45rem' }}>Need Guidance Choosing a Course?</h2>
            <p style={{ color: '#DDD8CC', margin: 0 }}>
              Speak directly with {siteData.displayName} for syllabus overview, batch timings, and
              fee details.
            </p>
          </div>
          <div className="cta-band__actions">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold btn--lg"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
