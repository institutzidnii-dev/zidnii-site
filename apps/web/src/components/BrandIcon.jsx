import React from 'react';
import { siTelegram, siWhatsapp } from 'simple-icons';

// Official brand marks (from the simple-icons package), drawn in currentColor.
const icons = { telegram: siTelegram, whatsapp: siWhatsapp };

export default function BrandIcon({ name, className = 'w-6 h-6', ...props }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg role="img" viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" {...props}>
      <path d={icon.path} />
    </svg>
  );
}
