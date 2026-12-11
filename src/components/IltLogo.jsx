import React, { useId } from 'react';

/**
 * Monograma geométrico vectorial SVG fiel a ILT / ARQ.:
 * bloque ortogonal con i, L, t calada y sello ΛRQ. inferior derecho.
 */
export function IltLogo({ size = 24, color = '#0E0E10', className = '' }) {
  const maskId = `arq-cutout-${useId().replace(/:/g, '')}`;
  const sizeProps = size != null ? { width: size, height: size } : {};

  return (
    <svg
      {...sizeProps}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ILT ARQ."
      className={className}
      style={{ display: 'block', flexShrink: 0 }}
    >
      {/* Letra i: bloque superior con punto circular calado + fuste inferior */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0H10.5V20.5H0V0ZM5.25 15.2C7.82 15.2 9.9 13.12 9.9 10.55C9.9 7.98 7.82 5.9 5.25 5.9C2.68 5.9 0.6 7.98 0.6 10.55C0.6 13.12 2.68 15.2 5.25 15.2Z"
        fill={color}
      />
      <rect x="0" y="27" width="10.5" height="73" fill={color} />

      {/* Escuadra L */}
      <path d="M13 0H22V90H68V100H13V0Z" fill={color} />

      {/* Bloque principal con letra t calada */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.5 0H100V87.5H24.5V0ZM36.5 8V20.5H24.5V28H36.5V64C36.5 76.5 44.5 82 56.5 82C61.5 82 65.5 80.4 68.5 78.3L64.8 71.8C62.2 73.4 59.4 74.4 56.2 74.4C48.8 74.4 44.8 70.8 44.8 63.5V28H62V20.5H44.8V8H36.5Z"
        fill={color}
      />

      {/* Sello inferior derecho ARQ. con tipografía calada */}
      <mask id={maskId}>
        <rect x="70.5" y="90" width="29.5" height="10" fill="white" />
        <text
          x="85.2"
          y="97.4"
          textAnchor="middle"
          fill="black"
          fontFamily="Montserrat, sans-serif"
          fontSize="7.4"
          fontWeight="600"
          letterSpacing="0.4"
        >
          ARQ.
        </text>
      </mask>
      <rect
        x="70.5"
        y="90"
        width="29.5"
        height="10"
        fill={color}
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
