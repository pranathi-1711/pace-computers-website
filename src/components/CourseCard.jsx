import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getCourseIcon } from '../utils/icons';
import { getCourseWhatsAppUrl } from '../utils/whatsapp';

export function CourseCard({ course }) {
  const Icon = getCourseIcon(course.icon);

  return (
    <article className="course-card" id={course.id}>
      <div className="course-card__top">
        <div className="course-card__icon" aria-hidden="true">
          <Icon size={24} strokeWidth={1.75} />
        </div>
        {course.category && (
          <span className="course-card__category">{course.category}</span>
        )}
      </div>

      <h3 className="course-card__title">{course.title}</h3>
      <p className="course-card__desc">{course.shortDescription}</p>

      <div className="course-card__meta">
        <div className="course-card__meta-row">
          <span className="course-card__meta-label">Duration</span>
          <span className="course-card__meta-value">{course.duration}</span>
        </div>
        <div className="course-card__meta-row">
          <span className="course-card__meta-label">Fees</span>
          <span className="course-card__meta-value">{course.fees}</span>
        </div>
        <div className="course-card__meta-row">
          <span className="course-card__meta-label">Training</span>
          <span className="course-card__meta-value">{course.mode || 'Online & Offline'}</span>
        </div>
      </div>

      <div className="course-card__actions">
        <a
          href={getCourseWhatsAppUrl(course.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary btn--sm"
        >
          <MessageCircle size={15} aria-hidden="true" />
          Enquire Now
        </a>
        <Link
          to={`/contact?course=${encodeURIComponent(course.title)}`}
          className="btn btn--outline btn--sm"
        >
          Contact Form
        </Link>
      </div>
    </article>
  );
}
