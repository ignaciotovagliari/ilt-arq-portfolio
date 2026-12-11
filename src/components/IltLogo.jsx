import React from 'react';
import { asset } from '../utils/asset';

/**
 * Monograma oficial ILT_ARQ calado en blanco limpio sobre fondo negro #0E0E10.
 */
export function IltLogo({ size = 24 }) {
  return (
    <img
      src={asset('/images/logo-mark.png')}
      alt="ILT ARQ."
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: 'invert(1) contrast(1.25)',
        mixBlendMode: 'lighten',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}
