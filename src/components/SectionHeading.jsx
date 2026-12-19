import React from 'react';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  const isCentered = align === 'center';

  return (
    <div className={`section-heading ${isCentered ? 'section-heading--center' : ''}`}>
      {eyebrow && (
        <span className={`section-eyebrow ${light ? 'section-eyebrow--light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      <span className={`gold-rule ${isCentered ? 'gold-rule--center' : ''}`} aria-hidden="true" />
      {subtitle && (
        <p className={`section-subtitle ${light ? 'section-subtitle--light' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
