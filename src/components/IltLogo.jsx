import React from 'react';
import { asset } from '../utils/asset';

/**
 * Logo oficial de ILT_ARQ (Ignacio Luca Tovagliari).
 */
export function IltLogo({ size = 42 }) {
  return (
    <img
      src={asset('/images/logo-mark.png')}
      alt="ILT ARQ — Ignacio Luca Tovagliari"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        mixBlendMode: 'multiply',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}
