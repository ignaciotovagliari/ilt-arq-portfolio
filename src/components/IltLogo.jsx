import React from 'react';

/**
 * Monograma fiel a la identidad de @ilt_arq:
 * cuadrado negro con "it" geométrico blanco y sello "ARQ".
 */
export function IltLogo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ILT ARQ Monograma"
    >
      <rect width="64" height="64" fill="#141414" />
      {/* Letra i geométrica */}
      <rect x="13" y="13" width="4.5" height="4.5" fill="#FFFFFF" />
      <rect x="13" y="22" width="4.5" height="29" fill="#FFFFFF" />
      {/* Letra t geométrica */}
      <rect x="27" y="13" width="4.5" height="31" fill="#FFFFFF" />
      <rect x="21" y="22" width="18" height="4" fill="#FFFFFF" />
      <path d="M27 44C27 48.5 30 51 35 51H40V46.8H35.5C32.8 46.8 31.5 45.6 31.5 43.2V44H27Z" fill="#FFFFFF" />
      {/* Sello ARQ inferior derecho */}
      <rect x="43" y="47" width="16" height="9" fill="#FFFFFF" />
      <text
        x="51"
        y="53.6"
        textAnchor="middle"
        fill="#141414"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="6.4"
        fontWeight="600"
        letterSpacing="0.5"
      >
        ARQ
      </text>
    </svg>
  );
}
