import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { withBaseUrl } from '../utils/assetUrl';

export function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const item = items[currentIndex];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (event.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={20} />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              aria-label="Previous photograph"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Next photograph"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="lightbox__image-wrap">
          <img src={withBaseUrl(item.image)} alt={item.alt || item.title} />
        </div>

        <div className="lightbox__caption">
          <div>
            <h3>{item.title}</h3>
            {item.caption && <p>{item.caption}</p>}
          </div>
          <span style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
