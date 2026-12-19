import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Enquire on WhatsApp"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span className="whatsapp-float__label">WhatsApp</span>
    </a>
  );
}
