import React from 'react';

/**
 * Símbolos arquitectónicos sintéticos (inspirados en BAAG):
 * Cada obra tiene su propio diagrama geométrico en línea fina (#0E0E10)
 * que al pasar el cursor pasa a su versión rellena / enfática.
 */
export function ProjectEmblem({ slug, active = false }) {
  const stroke = '#0E0E10';
  const fillMass = active ? '#0E0E10' : 'none';
  const strokeW = active ? 1.8 : 1.25;
  const invStroke = active ? '#FFFFFF' : '#0E0E10';

  const commonProps = {
    viewBox: '0 0 120 120',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: 'w-[72%] h-[72%] transition-transform duration-300 ease-out group-hover:scale-[1.04]',
    'aria-hidden': true,
  };

  switch (slug) {
    /* 01 — Jardín de Infantes, Barracas (1/2): Planta modular con patio circular central */
    case 'jardin-de-infantes-1':
      return (
        <svg {...commonProps}>
          <rect x="20" y="24" width="80" height="72" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <circle cx="60" cy="60" r="17" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
          <line x1="20" y1="48" x2="43" y2="48" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="77" y1="48" x2="100" y2="48" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="20" y1="72" x2="43" y2="72" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="77" y1="72" x2="100" y2="72" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="60" y1="24" x2="60" y2="43" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="60" y1="77" x2="60" y2="96" stroke={invStroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 02 — Jardín de Infantes, Barracas (2/2): Corte de cubierta diente de sierra y galería */
    case 'jardin-barracas-2':
      return (
        <svg {...commonProps}>
          <path
            d="M18 88V52L46 34V52L74 34V52L102 34V88H18Z"
            stroke={stroke}
            strokeWidth={strokeW}
            fill={fillMass}
            strokeLinejoin="miter"
          />
          <line x1="12" y1="88" x2="108" y2="88" stroke={stroke} strokeWidth={strokeW} />
          <line x1="46" y1="52" x2="46" y2="88" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="74" y1="52" x2="74" y2="88" stroke={invStroke} strokeWidth={strokeW} />
          <rect x="27" y="64" width="10" height="24" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
          <rect x="83" y="64" width="10" height="24" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
        </svg>
      );

    /* 03 — Vivienda Unifamiliar de Interés Social: Corte compacto con cubierta a dos aguas y doble altura */
    case 'vivienda-interes-social':
      return (
        <svg {...commonProps}>
          <path
            d="M24 92V50L60 22L96 50V92H24Z"
            stroke={stroke}
            strokeWidth={strokeW}
            fill={fillMass}
            strokeLinejoin="miter"
          />
          <line x1="24" y1="64" x2="64" y2="64" stroke={invStroke} strokeWidth={strokeW} />
          <line x1="64" y1="64" x2="64" y2="92" stroke={invStroke} strokeWidth={strokeW} />
          <rect x="35" y="72" width="16" height="20" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
          <circle cx="76" cy="48" r="5" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
        </svg>
      );

    /* 04 — Edificio Residencial Navarro 3430: Alzado en losas horizontales y balcones alternados */
    case 'navarro-3430':
      return (
        <svg {...commonProps}>
          <rect x="30" y="18" width="60" height="84" stroke={stroke} strokeWidth={strokeW} fill="none" />
          <rect x="30" y="18" width="60" height="14" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="30" y="38" width="42" height="14" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="48" y="58" width="42" height="14" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="30" y="78" width="60" height="24" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="52" y="86" width="16" height="16" stroke={invStroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
        </svg>
      );

    /* 05 — Centro Cultural Libertador: Gran pórtico en voladizo sobre plaza pública */
    case 'centro-cultural-libertador':
      return (
        <svg {...commonProps}>
          <rect x="16" y="32" width="88" height="28" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="26" y="60" width="18" height="32" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="76" y="60" width="14" height="32" stroke={stroke} strokeWidth={strokeW} fill="none" />
          <line x1="12" y1="92" x2="108" y2="92" stroke={stroke} strokeWidth={strokeW} />
          <line x1="30" y1="46" x2="90" y2="46" stroke={invStroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 06 — Proyecto "NEXO" (1/2): Dos volúmenes vinculados por un puente central */
    case 'proyecto-nexo-1':
      return (
        <svg {...commonProps}>
          <rect x="18" y="26" width="30" height="68" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="72" y="26" width="30" height="68" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <path d="M48 44L72 56V72L48 60V44Z" stroke={stroke} strokeWidth={strokeW} fill={active ? '#FFFFFF' : 'none'} />
          <line x1="48" y1="52" x2="72" y2="64" stroke={stroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 07 — Proyecto "NEXO" (2/2): Trama estructural isométrica conectada */
    case 'proyecto-nexo-2':
      return (
        <svg {...commonProps}>
          <polygon points="60,18 98,38 98,82 60,102 22,82 22,38" stroke={stroke} strokeWidth={strokeW} fill="none" />
          <polygon points="60,18 98,38 60,58 22,38" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <line x1="60" y1="58" x2="60" y2="102" stroke={stroke} strokeWidth={strokeW} />
          <line x1="22" y1="60" x2="60" y2="80" stroke={stroke} strokeWidth={strokeW} />
          <line x1="98" y1="60" x2="60" y2="80" stroke={stroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 08 — Exploración Morfológica con Curvas Cónicas: Cáscara paraboloide hiperbólico */
    case 'curvas-conicas':
      return (
        <svg {...commonProps}>
          <path
            d="M16 86 Q 52 20 104 34 Q 82 64 104 86 Z"
            stroke={stroke}
            strokeWidth={strokeW}
            fill={fillMass}
          />
          <path
            d="M16 86 Q 56 44 90 86"
            stroke={invStroke}
            strokeWidth={strokeW}
            fill={active ? '#FFFFFF' : 'none'}
          />
          <path
            d="M28 86 Q 58 60 80 86"
            stroke={stroke}
            strokeWidth={strokeW}
            fill="none"
          />
          <line x1="12" y1="86" x2="108" y2="86" stroke={stroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 09 — Proyecto FADER — Exterior e Interior: Umbral en perspectiva y plano de luz */
    case 'proyecto-fader':
      return (
        <svg {...commonProps}>
          <rect x="20" y="22" width="80" height="76" stroke={stroke} strokeWidth={strokeW} fill="none" />
          <rect x="38" y="38" width="44" height="44" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <line x1="20" y1="22" x2="38" y2="38" stroke={stroke} strokeWidth={strokeW} />
          <line x1="100" y1="22" x2="82" y2="38" stroke={stroke} strokeWidth={strokeW} />
          <line x1="20" y1="98" x2="38" y2="82" stroke={stroke} strokeWidth={strokeW} />
          <line x1="100" y1="98" x2="82" y2="82" stroke={stroke} strokeWidth={strokeW} />
        </svg>
      );

    /* 10 — Edificio 'Calderón', CABA — Departamento: Planta arquitectónica sintética */
    case 'edificio-calderon':
      return (
        <svg {...commonProps}>
          <rect x="22" y="22" width="76" height="76" stroke={stroke} strokeWidth={strokeW} fill="none" />
          <rect x="22" y="22" width="32" height="34" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <rect x="64" y="62" width="34" height="36" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
          <line x1="54" y1="22" x2="54" y2="98" stroke={stroke} strokeWidth={strokeW} />
          <line x1="22" y1="62" x2="98" y2="62" stroke={stroke} strokeWidth={strokeW} />
          <path d="M54 44 A 12 12 0 0 1 66 56" stroke={stroke} strokeWidth={strokeW} fill="none" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <rect x="24" y="24" width="72" height="72" stroke={stroke} strokeWidth={strokeW} fill={fillMass} />
        </svg>
      );
  }
}
