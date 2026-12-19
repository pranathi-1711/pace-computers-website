import siteData from '../content/site.json';

/**
 * Generates a WhatsApp link with a prefilled enquiry message.
 * @param {string} message - Plain text message to prefill.
 * @returns {string} Full https://wa.me/... URL
 */
export function buildWhatsAppUrl(message) {
  const number = (siteData.whatsappNumber || '919848862626').replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Course-specific enquiry message following PACE Computers guidelines.
 * @param {string} courseTitle
 * @returns {string}
 */
export function getCourseWhatsAppUrl(courseTitle) {
  const message = `Hello PACE Computers, I would like to know more about your ${courseTitle} course.`;
  return buildWhatsAppUrl(message);
}

/**
 * General institute enquiry link.
 * @returns {string}
 */
export function getGeneralWhatsAppUrl() {
  return buildWhatsAppUrl(
    'Hello PACE Computers, I would like to enquire about your courses, batch timings, and fee details.'
  );
}

/**
 * Contact-form-prefilled WhatsApp message.
 * @param {{name: string, phone: string, course: string, message: string}} payload
 * @returns {string}
 */
export function getFormWhatsAppUrl({ name, phone, course, message }) {
  const lines = [
    'Hello PACE Computers, I would like to enquire about a course.',
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    course ? `Interested Course: ${course}` : null,
    message ? `Message: ${message}` : null,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}
