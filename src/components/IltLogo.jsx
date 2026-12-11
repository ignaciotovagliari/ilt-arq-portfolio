import React, { useId } from 'react';

/**
 * Monograma geométrico vectorial SVG fiel a ILT / ΛRQ.:
 * - Columna izquierda de la "i" con punto circular calado
 * - Escuadra "L"
 * - Bloque superior derecho con "t" calada en blanco
 * - Sello inferior derecho con letra griega Lambda mayúscula: "ΛRQ." (\u039B)
 * - Opcionalmente incluye "Ignacio Luca Tovagliari." dentro del mismo viewBox
 *   con textLength="100" lengthAdjust="spacing" para escalar como una única pieza gráfica.
 */
export function IltLogo({
  size = 24,
  color = '#0E0E10',
  showName = false,
  className = '',
}) {
  const maskId = `arq-cutout-${useId().replace(/:/g, '')}`;
  const viewBox = showName ? '0 0 100 109.5' : '0 0 100 100';
  const sizeProps =
    size != null
      ? { width: size, height: showName ? Math.round(size * 1.095) : size }
      : {};

  return (
    <svg
      {...sizeProps}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={
        showName
          ? 'ILT ΛRQ. — Ignacio Luca Tovagliari.'
          : 'ILT ΛRQ.'
      }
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

      {/* Sello inferior derecho ΛRQ. con letra griega Lambda (\u039B) calada */}
      <mask id={maskId}>
        <rect x="70.5" y="90" width="29.5" height="10" fill="white" />
        <text
          x="85.25"
          y="97.5"
          textAnchor="middle"
          fill="black"
          fontFamily="Montserrat, sans-serif"
          fontSize="7.5"
          fontWeight="600"
          letterSpacing="0.35"
        >
          {'\u039BRQ.'}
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

      {/* Nombre integrado dentro del mismo SVG para escalar exactamente al ancho del bloque */}
      {showName && (
        <text
          x="0"
          y="107"
          textLength="100"
          lengthAdjust="spacing"
          fill={color}
          fontFamily="Montserrat, sans-serif"
          fontSize="5.2"
          fontWeight="500"
        >
          Ignacio Luca Tovagliari.
        </text>
      )}
    </svg>
  );
}
