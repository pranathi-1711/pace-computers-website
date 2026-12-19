import React from 'react';
import siteData from '../content/site.json';
import { withBaseUrl } from '../utils/assetUrl';

export function BrandMark({ light = false }) {
  const hasLogo = Boolean(siteData.logoImage && siteData.logoImage.trim());

  return (
    <span className={`brand ${light ? 'brand--light' : ''}`}>
      {hasLogo ? (
        <img
          src={withBaseUrl(siteData.logoImage)}
          alt={`${siteData.displayName} logo`}
          className="brand__logo-img"
        />
      ) : (
        <span className="brand__monogram" aria-hidden="true">
          PC
        </span>
      )}
      <span className="brand__text">
        <span className="brand__name">{siteData.displayName}</span>
        <span className="brand__tagline">{siteData.tagline}</span>
      </span>
    </span>
  );
}
