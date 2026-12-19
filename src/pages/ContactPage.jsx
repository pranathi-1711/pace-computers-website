import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  MapPin,
  MessageCircle,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  Info,
  Send,
} from 'lucide-react';
import siteData from '../content/site.json';
import coursesData from '../content/courses.json';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { SectionHeading } from '../components/SectionHeading';
import { getGeneralWhatsAppUrl, getFormWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCourse = searchParams.get('course') || '';

  const visibleCourses = useMemo(
    () => (coursesData.courses || []).filter((c) => c.visible !== false),
    []
  );

  const [form, setForm] = useState({
    name: '',
    phone: '',
    course: initialCourse || (visibleCourses[0]?.title ?? ''),
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    if (initialCourse) {
      setForm((prev) => ({ ...prev, course: initialCourse }));
    }
  }, [initialCourse]);

  const formEndpoint = siteData.contactForm?.endpoint?.trim() || '';
  const hasEndpoint = Boolean(formEndpoint);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (!form.course) {
      next.course = 'Please select the course you are interested in.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please enter a brief enquiry message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Never pretend enquiries are stored when no submission service is configured.
    if (!hasEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'No email/form submission endpoint is currently configured on this website, so this form cannot store or email enquiries directly yet. Use the WhatsApp button below to send your enquiry immediately with these details prefilled.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your enquiry...' });

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          course: form.course,
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      setStatus({
        type: 'success',
        message:
          'Thank you. Your enquiry has been submitted successfully. PACE Computers will contact you regarding course details and timings.',
      });
      setForm({
        name: '',
        phone: '',
        course: visibleCourses[0]?.title ?? '',
        message: '',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit the form right now. Please call us directly or send your enquiry via WhatsApp below.',
      });
    }
  };

  return (
    <>
      <SeoHead
        title={`Contact Us | ${siteData.displayName} — Pithapuram`}
        description={`Contact ${siteData.officialName} in Pithapuram, Andhra Pradesh. Phone: ${siteData.phoneDisplay}. Enquire via phone, WhatsApp, or contact form.`}
      />

      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        lead={`Enquire about courses, batch timings, duration, and fees at ${siteData.officialName}, Pithapuram.`}
        breadcrumbLabel="Contact Us"
      />

      <section className="section section--ivory">
        <div className="container contact-grid">
          {/* Contact Information Card */}
          <div className="contact-card">
            <h3>Institute Contact Details</h3>
            <span className="gold-rule" aria-hidden="true" />

            <div className="contact-detail">
              <div className="contact-detail__icon" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact-detail__label">Phone</div>
                <div className="contact-detail__value">
                  <a href={`tel:${siteData.phoneRaw}`}>{siteData.phoneDisplay}</a>
                </div>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-detail__label">Address</div>
                <div className="contact-detail__value" style={{ fontWeight: 500 }}>
                  {siteData.address.full}
                </div>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon" aria-hidden="true">
                <Clock size={20} />
              </div>
              <div>
                <div className="contact-detail__label">Batch Timings / Fees / Duration</div>
                <div className="contact-detail__value" style={{ fontWeight: 500 }}>
                  {siteData.batchTimings}
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a href={`tel:${siteData.phoneRaw}`} className="btn btn--primary">
                <Phone size={16} aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
              <a
                href={siteData.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Open in Maps
              </a>
            </div>
          </div>

          {/* Course Enquiry Form */}
          <div className="contact-card">
            <h3>Course Enquiry Form</h3>
            <span className="gold-rule" aria-hidden="true" />

            {!hasEndpoint && (
              <div className="notice" style={{ marginBottom: '1.25rem' }}>
                <Info size={18} aria-hidden="true" />
                <span>
                  Direct email submission requires a form endpoint (such as Formspree) in{' '}
                  <code className="code-inline">src/content/site.json</code>. Until configured, you
                  can fill out this form and send it directly via WhatsApp.
                </span>
              </div>
            )}

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="enquiry-name">Student Name *</label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-phone">Phone Number *</label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your 10-digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-course">Interested Course *</label>
                <select
                  id="enquiry-course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.course)}
                >
                  {visibleCourses.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
                {errors.course && <span className="form-error">{errors.course}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message">Message *</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  placeholder="Ask about batch timings, online/offline availability, duration, or fees..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              {status.type === 'success' && (
                <div className="notice notice--success" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="notice notice--error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="notice" role="status">
                  <Info size={18} aria-hidden="true" />
                  <div>
                    <p style={{ marginBottom: '0.65rem' }}>{status.message}</p>
                    <a
                      href={getFormWhatsAppUrl(form)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--whatsapp btn--sm"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      Send This Enquiry on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.25rem' }}>
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status.type === 'submitting'}
                >
                  <Send size={16} aria-hidden="true" />
                  {status.type === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                <a
                  href={getFormWhatsAppUrl(form)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="section section--white section--compact">
        <div className="container">
          <SectionHeading
            eyebrow="Location"
            title="Find Us in Pithapuram"
            subtitle={siteData.address.full}
          />
          <div className="map-frame">
            <iframe
              title="PACE Computers location map in Pithapuram"
              src={siteData.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
