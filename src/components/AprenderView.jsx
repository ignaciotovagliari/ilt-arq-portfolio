import React, { useEffect, useState } from 'react';

/* =========================================================
   MÓDULO 01 — SIMULADOR SVG DE ESCALA & ESCALERA (BLONDEL)
   ========================================================= */
function StairLabModule() {
  const [riser, setRiser] = useState(17.5); // h: 15..21 cm
  const [tread, setTread] = useState(28); // p: 24..32 cm

  const blondel = 2 * riser + tread;
  const angleRad = Math.atan2(riser, tread);
  const angleDeg = (angleRad * 180) / Math.PI;

  let statusLabel = 'PROPORCIÓN ÓPTIMA · CÓMODA';
  let statusVariant = 'optimal';
  let diagnosis =
    'El módulo 2h + p coincide con el paso natural humano (~63 cm en plano horizontal). Permite ascender y descender con cadencia constante y apoyo completo del pie sin fatigar rodillas ni tobillos.';

  if (blondel < 62 || riser > 19.5) {
    statusLabel = 'PENDIENTE EXIGIDA / INCÓMODA';
    statusVariant = 'warning';
    diagnosis =
      'Contrahuella elevada o huella reducida respecto del paso natural: aumenta el esfuerzo vertical al subir y reduce la superficie de apoyo plantar al bajar, elevando el riesgo de tropiezo.';
  } else if (blondel > 65) {
    statusLabel = 'PASO LARGO / DESPROPORCIONADO';
    statusVariant = 'warning';
    diagnosis =
      'El desarrollo 2h + p excede la longitud natural de la zancada humana: obliga a estirar el paso o intercalar pasos cortos en cada huella, rompiendo el ritmo natural de circulación.';
  }

  // Geometría SVG a escala exacta (px por cm)
  const steps = 7;
  const scale = 1.25; // 1 cm = 1.25 unidades SVG
  const baseX = 74;
  const baseY = 292;
  const stepW = tread * scale;
  const stepH = riser * scale;
  const totalRun = steps * stepW;
  const totalRise = steps * stepH;
  const landingW = 54;
  const slabT = 14 * scale;

  // Polilínea superior de los escalones
  const topPoints = [`M ${baseX - 36} ${baseY} L ${baseX} ${baseY}`];
  for (let i = 0; i < steps; i++) {
    const x0 = baseX + i * stepW;
    const y0 = baseY - i * stepH;
    topPoints.push(`L ${x0} ${y0 - stepH} L ${x0 + stepW} ${y0 - stepH}`);
  }
  const topEndX = baseX + totalRun;
  const topEndY = baseY - totalRise;
  topPoints.push(`L ${topEndX + landingW} ${topEndY}`);

  // Polígono de la losa de escalera en corte (espesor perpendicular aproximado)
  const soffitOffset = slabT / Math.cos(angleRad);
  const stairSectionPath = [
    `M ${baseX} ${baseY}`,
    ...Array.from({ length: steps }, (_, i) => {
      const x0 = baseX + i * stepW;
      const y0 = baseY - i * stepH;
      return `L ${x0} ${y0 - stepH} L ${x0 + stepW} ${y0 - stepH}`;
    }),
    `L ${topEndX + landingW} ${topEndY}`,
    `L ${topEndX + landingW} ${topEndY + slabT}`,
    `L ${topEndX} ${topEndY + slabT}`,
    `L ${baseX + stepW} ${baseY}`,
    'Z',
  ].join(' ');

  // Silueta humana minimalista de 1.75 m (175 cm) parada en el nivel ±0.00
  const humanFootX = baseX - 18;
  const humanFootY = baseY;
  const humanH = 175 * scale; // 218.75 u
  const headR = 9;
  const headCy = humanFootY - humanH + headR;

  // Cota de un escalón intermedio (escalón 3)
  const dimStepIdx = 3;
  const dimX = baseX + dimStepIdx * stepW;
  const dimY = baseY - dimStepIdx * stepH;

  // Arco de pendiente en el arranque
  const arcR = 42;
  const arcEndX = baseX + arcR * Math.cos(angleRad);
  const arcEndY = baseY - arcR * Math.sin(angleRad);

  return (
    <div className="border-b border-[var(--fg)]">
      <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
        <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
          01 / LABORATORIO DE ESCALA &amp; ESCALERA — FÓRMULA DE BLONDEL
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--fg)]">
        {/* Columna izquierda: Corte SVG vectorial a escala */}
        <div className="px-4 md:px-8 py-6 flex flex-col justify-between bg-[var(--bg)]">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--muted)]">
              CORTE LONGITUDINAL A ESCALA · REFERENCIA HUMANA 1.75 M
            </span>
            <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
              7 ALZADAS · ΔH = {((steps * riser) / 100).toFixed(2)} M
            </span>
          </div>

          <div className="w-full border border-[var(--rule)] bg-[var(--bg)] p-2">
            <svg
              viewBox="0 0 560 330"
              className="w-full h-auto block text-[var(--fg)]"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label={`Corte de escalera con contrahuella ${riser} cm y huella ${tread} cm`}
            >
              {/* Línea de suelo ±0.00 */}
              <line
                x1="14"
                y1={baseY}
                x2="546"
                y2={baseY}
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* Línea de proyección del descanso superior */}
              <line
                x1={topEndX}
                y1={topEndY}
                x2="546"
                y2={topEndY}
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="3 3"
                opacity="0.45"
              />

              {/* Sección de losa de escalera */}
              <path
                d={stairSectionPath}
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              {/* Línea de desarrollo superior reforzada */}
              <path
                d={topPoints.join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              {/* Línea auxiliar de pendiente (narices de escalón) */}
              <line
                x1={baseX}
                y1={baseY}
                x2={topEndX}
                y2={topEndY}
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="4 3"
                opacity="0.55"
              />

              {/* Arco de ángulo de pendiente */}
              <path
                d={`M ${baseX + arcR} ${baseY} A ${arcR} ${arcR} 0 0 0 ${arcEndX} ${arcEndY}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <text
                x={baseX + arcR + 6}
                y={baseY - 8}
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8.5"
                fontWeight="500"
              >
                {angleDeg.toFixed(1)}°
              </text>

              {/* Cota dinámica de Contrahuella (h) */}
              <line
                x1={dimX - 10}
                y1={dimY}
                x2={dimX - 10}
                y2={dimY - stepH}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <line
                x1={dimX - 13}
                y1={dimY}
                x2={dimX - 7}
                y2={dimY}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <line
                x1={dimX - 13}
                y1={dimY - stepH}
                x2={dimX - 7}
                y2={dimY - stepH}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <text
                x={dimX - 15}
                y={dimY - stepH / 2 + 3}
                textAnchor="end"
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8.5"
                fontWeight="600"
              >
                h {riser}
              </text>

              {/* Cota dinámica de Huella (p) */}
              <line
                x1={dimX}
                y1={dimY - stepH - 12}
                x2={dimX + stepW}
                y2={dimY - stepH - 12}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <line
                x1={dimX}
                y1={dimY - stepH - 15}
                x2={dimX}
                y2={dimY - stepH - 9}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <line
                x1={dimX + stepW}
                y1={dimY - stepH - 15}
                x2={dimX + stepW}
                y2={dimY - stepH - 9}
                stroke="currentColor"
                strokeWidth="0.8"
              />
              <text
                x={dimX + stepW / 2}
                y={dimY - stepH - 17}
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8.5"
                fontWeight="600"
              >
                p {tread}
              </text>

              {/* Silueta humana minimalista de 1.75 m */}
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <circle cx={humanFootX} cy={headCy} r={headR} />
                {/* Cuello y torso arquitectónico rectilíneo */}
                <path
                  d={`M ${humanFootX - 10} ${headCy + headR + 5} L ${humanFootX + 10} ${headCy + headR + 5} L ${humanFootX + 7} ${humanFootY - 96} L ${humanFootX - 7} ${humanFootY - 96} Z`}
                />
                {/* Piernas */}
                <line
                  x1={humanFootX - 4}
                  y1={humanFootY - 96}
                  x2={humanFootX - 5}
                  y2={humanFootY}
                />
                <line
                  x1={humanFootX + 4}
                  y1={humanFootY - 96}
                  x2={humanFootX + 5}
                  y2={humanFootY}
                />
              </g>

              {/* Cota vertical 1.75 m de la figura humana */}
              <line
                x1="22"
                y1={humanFootY}
                x2="22"
                y2={humanFootY - humanH}
                stroke="currentColor"
                strokeWidth="0.7"
                opacity="0.6"
              />
              <line x1="18" y1={humanFootY} x2="26" y2={humanFootY} stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
              <line
                x1="18"
                y1={humanFootY - humanH}
                x2="26"
                y2={humanFootY - humanH}
                stroke="currentColor"
                strokeWidth="0.7"
                opacity="0.6"
              />
              <text
                x="26"
                y={humanFootY - humanH + 9}
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8"
                fontWeight="500"
                opacity="0.7"
              >
                1.75 m
              </text>

              {/* Cota de nivel total */}
              <text
                x={topEndX + landingW - 2}
                y={topEndY - 6}
                textAnchor="end"
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8.5"
                fontWeight="500"
              >
                +{((steps * riser) / 100).toFixed(2)} m
              </text>
              <text
                x="542"
                y={baseY + 13}
                textAnchor="end"
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8"
                fontWeight="500"
                opacity="0.65"
              >
                NIVEL ±0.00
              </text>

              {/* Referencia oculta de soffit */}
              <title>{`Soffit: ${soffitOffset.toFixed(1)}`}</title>
            </svg>
          </div>
        </div>

        {/* Columna derecha: Controles y Diagnóstico */}
        <div className="px-4 md:px-8 py-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            {/* Slider Contrahuella (h) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="slider-riser"
                  className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)]"
                >
                  CONTRAHUELLA (h)
                </label>
                <span className="font-semibold text-[13px] text-[var(--fg)] tabular-nums">
                  {riser.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-riser"
                type="range"
                min="15"
                max="21"
                step="0.5"
                value={riser}
                onChange={(e) => setRiser(Number(e.target.value))}
                className="arch-slider cursor-pointer"
              />
              <div className="flex justify-between font-normal text-[9px] tracking-[0.12em] uppercase text-[var(--muted)] tabular-nums">
                <span>15 CM</span>
                <span>18 CM</span>
                <span>21 CM</span>
              </div>
            </div>

            {/* Slider Huella (p) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="slider-tread"
                  className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)]"
                >
                  HUELLA (p)
                </label>
                <span className="font-semibold text-[13px] text-[var(--fg)] tabular-nums">
                  {tread.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-tread"
                type="range"
                min="24"
                max="32"
                step="0.5"
                value={tread}
                onChange={(e) => setTread(Number(e.target.value))}
                className="arch-slider cursor-pointer"
              />
              <div className="flex justify-between font-normal text-[9px] tracking-[0.12em] uppercase text-[var(--muted)] tabular-nums">
                <span>24 CM</span>
                <span>28 CM</span>
                <span>32 CM</span>
              </div>
            </div>

            {/* Lectura en vivo: Blondel + Pendiente */}
            <div className="grid grid-cols-2 border border-[var(--fg)] divide-x divide-[var(--fg)]">
              <div className="p-3 flex flex-col gap-1">
                <span className="font-medium text-[9px] tracking-[0.18em] uppercase text-[var(--muted)]">
                  BLONDEL (2h + p)
                </span>
                <span className="font-semibold text-[18px] text-[var(--fg)] tabular-nums leading-none">
                  {blondel.toFixed(1)} cm
                </span>
                <span className="font-normal text-[9px] tracking-[0.1em] uppercase text-[var(--muted)]">
                  RANGO IDEAL: 62 — 65 CM
                </span>
              </div>

              <div className="p-3 flex flex-col gap-1">
                <span className="font-medium text-[9px] tracking-[0.18em] uppercase text-[var(--muted)]">
                  PENDIENTE
                </span>
                <span className="font-semibold text-[18px] text-[var(--fg)] tabular-nums leading-none">
                  {angleDeg.toFixed(1)}°
                </span>
                <span className="font-normal text-[9px] tracking-[0.1em] uppercase text-[var(--muted)]">
                  RELACIÓN h / p
                </span>
              </div>
            </div>
          </div>

          {/* Diagnóstico técnico */}
          <div className="border border-[var(--fg)] flex flex-col">
            <div
              className={`px-3.5 py-2 font-medium text-[10px] tracking-[0.18em] uppercase ${
                statusVariant === 'optimal'
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--fg)] border-b border-[var(--fg)]'
              }`}
            >
              {statusLabel}
            </div>
            <p className="m-0 px-3.5 py-3 font-normal text-[12px] leading-[1.65] text-[var(--fg)]">
              {diagnosis}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MÓDULO 02 — SECUENCIA CONSTRUCTIVA PASO A PASO (0 A 100)
   ========================================================= */
const CONSTRUCTION_STAGES = [
  {
    code: '01',
    title: '01 / FUNDACIÓN & NIVELACIÓN',
    short: 'FUNDACIÓN & NIVELACIÓN',
    what:
      'Excavación hasta suelo firme, hormigón de limpieza, zapata corrida o base armada, viga de encadenado inferior y contrapiso armado con carpeta de nivelación que define el plano ±0.00.',
    criterion:
      'Verificar tensión admisible del terreno, recubrimiento mínimo de armaduras (5 cm contra suelo) y nivelación láser. Si falla el apoyo o el encadenado, aparecen asentamientos diferenciales y fisuras estructurales en toda la envolvente.',
  },
  {
    code: '02',
    title: '02 / ESTRUCTURA METÁLICA (IPN)',
    short: 'ESTRUCTURA METÁLICA (IPN)',
    what:
      'Montaje de placas base con pernos de anclaje químicos o embebidos, izado y aplomado de columnas IPN, vinculación de vigas principales y correas mediante cartelas abulonadas o soldadura calificada.',
    criterion:
      'Controlar plomo, escuadra, torque de bulones y protección anticorrosiva en obra. Un encuentro mal resuelto o un apoyo sin nivelar induce excentricidades no previstas y deformaciones excesivas en carpinterías y cerramientos.',
  },
  {
    code: '03',
    title: '03 / AISLACIÓN HIDRÓFUGA & TÉRMICA',
    short: 'AISLACIÓN HIDRÓFUGA & TÉRMICA',
    what:
      'Ejecución de cajón hidrófugo horizontal y vertical en contacto con el terreno, colocación continua de aislación térmica por exterior del perfil IPN (EPS de alta densidad o lana mineral) y barrera de vapor del lado cálido.',
    criterion:
      'Mantener continuidad absoluta de la envolvente y romper el puente térmico sobre el acero IPN. Si se interrumpe la aislación o se invierte la barrera de vapor, se produce condensación intersticial, corrosión del perfil y patologías de humedad interior.',
  },
  {
    code: '04',
    title: '04 / CERRAMIENTO & CARPINTERÍA',
    short: 'CERRAMIENTO & CARPINTERÍA',
    what:
      'Colocación de revestimiento exterior, cámara ventilada, placa interior de terminación y montaje de carpintería con Ruptura de Puente Térmico (RPT) + Doble Vidriado Hermético (DVH), sellados perimetrales y goterón inferior.',
    criterion:
      'Resolver el encuentro antepecho-marco con babeta metálica, pendiente hacia afuera y sellado elástico continuo. Un marco mal calafateado o sin goterón deriva agua de lluvia hacia el interior del muro y arruina las capas secas.',
  },
];

function ConstructionSequenceModule() {
  const [stage, setStage] = useState(0);
  const current = CONSTRUCTION_STAGES[stage];

  return (
    <div className="border-b border-[var(--fg)]">
      <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
        <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
          02 / SECUENCIA CONSTRUCTIVA PASO A PASO — DE 0 A 100
        </h2>
      </div>

      {/* Selector horizontal de 4 etapas */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[var(--fg)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--fg)]">
        {CONSTRUCTION_STAGES.map((st, idx) => {
          const active = idx === stage;
          return (
            <button
              key={st.code}
              type="button"
              onClick={() => setStage(idx)}
              className={`px-4 py-3 text-left font-medium text-[10px] tracking-[0.16em] uppercase border-0 cursor-pointer transition-colors duration-150 ${
                active
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
              }`}
            >
              {st.title}
            </button>
          );
        })}
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--fg)]">
        {/* Columna izquierda: Detalle Constructivo SVG Acumulativo */}
        <div className="px-4 md:px-8 py-6 bg-[var(--bg)]">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--muted)]">
              CORTE CONSTRUCTIVO ACUMULATIVO · CAPA 01 → {current.code}
            </span>
            <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
              ETAPA {current.code} / 04
            </span>
          </div>

          <div className="w-full border border-[var(--rule)] p-2">
            <svg
              viewBox="0 0 560 310"
              className="w-full h-auto block text-[var(--fg)]"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label={`Detalle constructivo etapa ${current.code}: ${current.short}`}
            >
              <defs>
                <pattern
                  id="soil-hatch"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line x1="0" y1="0" x2="0" y2="10" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
                </pattern>
                <pattern
                  id="insul-hatch"
                  width="12"
                  height="12"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 0 6 L 6 0 L 12 6 L 6 12 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    opacity="0.7"
                  />
                </pattern>
              </defs>

              {/* Terreno natural (siempre visible) */}
              <rect x="20" y="232" width="520" height="62" fill="url(#soil-hatch)" />
              <line x1="20" y1="232" x2="540" y2="232" stroke="currentColor" strokeWidth="1" />
              <text x="32" y="226" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="8" fontWeight="500" opacity="0.65">
                TERRENO NATURAL
              </text>

              {/* ETAPA 01: FUNDACIÓN & NIVELACIÓN */}
              <g opacity={stage === 0 ? 1 : 0.72}>
                {/* Zapata armada */}
                <rect
                  x="160"
                  y="246"
                  width="136"
                  height="34"
                  fill="var(--bg)"
                  stroke="currentColor"
                  strokeWidth={stage === 0 ? '1.8' : '1'}
                />
                {/* Fuste / Viga de encadenado */}
                <rect
                  x="198"
                  y="214"
                  width="60"
                  height="32"
                  fill="var(--bg)"
                  stroke="currentColor"
                  strokeWidth={stage === 0 ? '1.8' : '1'}
                />
                {/* Contrapiso + carpeta interior (derecha) */}
                <rect
                  x="258"
                  y="214"
                  width="260"
                  height="18"
                  fill="currentColor"
                  fillOpacity="0.1"
                  stroke="currentColor"
                  strokeWidth={stage === 0 ? '1.5' : '0.9'}
                />
                {/* Armadura esquemática */}
                <line x1="170" y1="272" x2="286" y2="272" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
                <circle cx="182" cy="268" r="2" fill="currentColor" />
                <circle cx="228" cy="268" r="2" fill="currentColor" />
                <circle cx="274" cy="268" r="2" fill="currentColor" />
                <text x="392" y="208" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="8" fontWeight="600">
                  NIVEL ±0.00 · CARPETA
                </text>
              </g>

              {/* ETAPA 02: ESTRUCTURA METÁLICA (IPN) */}
              {stage >= 1 && (
                <g opacity={stage === 1 ? 1 : 0.85}>
                  {/* Placa base + pernos */}
                  <rect
                    x="202"
                    y="206"
                    width="52"
                    height="8"
                    fill="currentColor"
                  />
                  <line x1="210" y1="206" x2="210" y2="226" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="246" y1="206" x2="246" y2="226" stroke="currentColor" strokeWidth="1.2" />

                  {/* Columna IPN */}
                  <rect
                    x="214"
                    y="46"
                    width="28"
                    height="160"
                    fill="currentColor"
                    fillOpacity="0.14"
                    stroke="currentColor"
                    strokeWidth={stage === 1 ? '1.8' : '1.1'}
                  />
                  <line x1="219" y1="46" x2="219" y2="206" stroke="currentColor" strokeWidth="1" />
                  <line x1="237" y1="46" x2="237" y2="206" stroke="currentColor" strokeWidth="1" />

                  {/* Viga IPN superior */}
                  <rect
                    x="242"
                    y="46"
                    width="276"
                    height="24"
                    fill="currentColor"
                    fillOpacity="0.14"
                    stroke="currentColor"
                    strokeWidth={stage === 1 ? '1.8' : '1.1'}
                  />
                  <line x1="242" y1="51" x2="518" y2="51" stroke="currentColor" strokeWidth="0.9" />
                  <line x1="242" y1="65" x2="518" y2="65" stroke="currentColor" strokeWidth="0.9" />

                  {/* Cartela abulonada */}
                  <polygon
                    points="242,70 264,70 242,92"
                    fill="currentColor"
                    fillOpacity="0.25"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <text x="300" y="39" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="8" fontWeight="600">
                    VIGA + COLUMNA IPN
                  </text>
                </g>
              )}

              {/* ETAPA 03: AISLACIÓN HIDRÓFUGA & TÉRMICA */}
              {stage >= 2 && (
                <g opacity={stage === 2 ? 1 : 0.9}>
                  {/* Aislación térmica exterior continua (rompe puente térmico sobre IPN) */}
                  <rect
                    x="184"
                    y="38"
                    width="30"
                    height="176"
                    fill="url(#insul-hatch)"
                    stroke="currentColor"
                    strokeWidth={stage === 2 ? '1.8' : '1'}
                  />
                  {/* Aislación horizontal en cubierta */}
                  <rect
                    x="184"
                    y="24"
                    width="334"
                    height="14"
                    fill="url(#insul-hatch)"
                    stroke="currentColor"
                    strokeWidth={stage === 2 ? '1.5' : '0.9'}
                  />
                  {/* Capa aisladora hidrófuga + barrera de vapor (línea continua gruesa) */}
                  <polyline
                    points="184,214 258,214 258,232 518,232"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <line
                    x1="244"
                    y1="70"
                    x2="244"
                    y2="206"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeDasharray="6 2"
                  />
                  <text x="176" y="122" textAnchor="end" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="8" fontWeight="600">
                    AISLACIÓN TÉRMICA
                  </text>
                  <text x="176" y="133" textAnchor="end" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" opacity="0.7">
                    (RUPTURA PUENTE TÉRMICO)
                  </text>
                </g>
              )}

              {/* ETAPA 04: CERRAMIENTO & CARPINTERÍA */}
              {stage >= 3 && (
                <g>
                  {/* Revestimiento exterior con cámara */}
                  <rect
                    x="164"
                    y="24"
                    width="12"
                    height="190"
                    fill="currentColor"
                    fillOpacity="0.22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  {/* Placa interior de terminación */}
                  <rect
                    x="248"
                    y="70"
                    width="8"
                    height="144"
                    fill="var(--bg)"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  {/* Carpintería RPT + DVH embebida en muro */}
                  <rect
                    x="160"
                    y="92"
                    width="96"
                    height="64"
                    fill="var(--bg)"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  {/* Doble Vidriado Hermético (DVH) */}
                  <line x1="205" y1="98" x2="205" y2="150" stroke="currentColor" strokeWidth="1.3" />
                  <line x1="211" y1="98" x2="211" y2="150" stroke="currentColor" strokeWidth="1.3" />
                  {/* Babeta + goterón exterior */}
                  <polyline
                    points="150,162 150,156 164,156"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <text x="148" y="116" textAnchor="end" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="8" fontWeight="600">
                    CARPINTERÍA RPT + DVH
                  </text>
                  <text x="148" y="164" textAnchor="end" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" opacity="0.7">
                    GOTERÓN / BABETA
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Columna derecha: Explicación + Criterio Clave + Botones */}
        <div className="px-4 md:px-8 py-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div>
              <span className="font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
                QUÉ SE EJECUTA EN ESTA ETAPA
              </span>
              <h3 className="mt-1.5 mb-2 font-semibold text-[14px] text-[var(--fg)]">
                {current.title}
              </h3>
              <p className="m-0 font-normal text-[12px] leading-[1.7] text-[var(--fg)]">
                {current.what}
              </p>
            </div>

            <div className="border border-[var(--fg)]">
              <div className="bg-[var(--fg)] text-[var(--bg)] px-3.5 py-2 font-medium text-[10px] tracking-[0.18em] uppercase">
                CRITERIO CLAVE / QUÉ PASA SI FALLA
              </div>
              <p className="m-0 px-3.5 py-3 font-normal text-[12px] leading-[1.65] text-[var(--fg)]">
                {current.criterion}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--rule)]">
            <button
              type="button"
              disabled={stage === 0}
              onClick={() => setStage((s) => Math.max(0, s - 1))}
              className={`font-medium text-[10px] tracking-[0.18em] uppercase px-3 py-2 border border-[var(--fg)] cursor-pointer transition-colors duration-150 ${
                stage === 0
                  ? 'opacity-30 pointer-events-none bg-transparent text-[var(--fg)]'
                  : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
              }`}
            >
              ← ANTERIOR
            </button>

            <span className="font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] tabular-nums">
              {current.code} / 04
            </span>

            <button
              type="button"
              disabled={stage === CONSTRUCTION_STAGES.length - 1}
              onClick={() => setStage((s) => Math.min(CONSTRUCTION_STAGES.length - 1, s + 1))}
              className={`font-medium text-[10px] tracking-[0.18em] uppercase px-3 py-2 border border-[var(--fg)] cursor-pointer transition-colors duration-150 ${
                stage === CONSTRUCTION_STAGES.length - 1
                  ? 'opacity-30 pointer-events-none bg-transparent text-[var(--fg)]'
                  : 'bg-[var(--fg)] text-[var(--bg)] hover:bg-transparent hover:text-[var(--fg)]'
              }`}
            >
              SIGUIENTE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MÓDULO 03 — MICRO-LECCIONES VISUALES (ESTADO A / ESTADO B)
   ========================================================= */
function LightLessonDiagram({ state }) {
  const isB = state === 'B';
  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full h-auto block text-[var(--fg)]"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={isB ? 'Luz cenital tamizada' : 'Luz lateral directa'}
    >
      {/* Habitación en corte */}
      {!isB ? (
        <>
          {/* Techo cerrado + abertura lateral izquierda */}
          <path
            d="M 48 44 L 312 44 L 312 174 L 48 174 L 48 134 M 48 76 L 48 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          {/* Plano de trabajo */}
          <line x1="90" y1="142" x2="286" y2="142" stroke="currentColor" strokeWidth="1" />
          {/* Rayos directos rasantes */}
          <line x1="16" y1="74" x2="152" y2="142" stroke="currentColor" strokeWidth="1.2" />
          <line x1="16" y1="94" x2="140" y2="156" stroke="currentColor" strokeWidth="1.2" />
          <line x1="16" y1="114" x2="120" y2="166" stroke="currentColor" strokeWidth="1.2" />
          {/* Zona de sombra profunda a la derecha */}
          <rect x="200" y="46" width="110" height="126" fill="currentColor" fillOpacity="0.16" />
          <text x="112" y="166" textAnchor="middle" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="600">
            ENCANDILAMIENTO
          </text>
          <text x="255" y="114" textAnchor="middle" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="500">
            SOMBRA DURA
          </text>
        </>
      ) : (
        <>
          {/* Techo con lucernario cenital + deflector */}
          <path
            d="M 48 174 L 48 44 L 146 44 L 146 22 L 214 22 M 214 44 L 312 44 L 312 174 L 48 174"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          {/* Lamas / deflector tamizador */}
          <line x1="160" y1="36" x2="200" y2="36" stroke="currentColor" strokeWidth="1.4" />
          {/* Plano de trabajo */}
          <line x1="90" y1="142" x2="286" y2="142" stroke="currentColor" strokeWidth="1" />
          {/* Rayos difusos homogéneos */}
          {[96, 136, 180, 224, 264].map((x) => (
            <line
              key={x}
              x1="180"
              y1="40"
              x2={x}
              y2="140"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
          ))}
          {/* Distribución lumínica pareja */}
          <rect x="52" y="138" width="256" height="8" fill="currentColor" fillOpacity="0.14" />
          <text x="180" y="165" textAnchor="middle" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="600">
            ILUMINACIÓN HOMOGÉNEA EN PLANO DE TRABAJO
          </text>
        </>
      )}
    </svg>
  );
}

function LineWeightLessonDiagram({ state }) {
  const isB = state === 'B';
  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full h-auto block text-[var(--fg)]"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={isB ? 'Valorización técnica de líneas' : 'Espesor único'}
    >
      {/* Muros cortados y losa */}
      <path
        d="M 54 166 L 54 52 L 306 52 L 306 166"
        fill="none"
        stroke="currentColor"
        strokeWidth={isB ? '3.2' : '1'}
      />
      <line
        x1="36"
        y1="166"
        x2="324"
        y2="166"
        stroke="currentColor"
        strokeWidth={isB ? '2.6' : '1'}
      />
      {/* Proyección de puerta / equipamiento al fondo */}
      <rect
        x="110"
        y="94"
        width="46"
        height="72"
        fill="none"
        stroke="currentColor"
        strokeWidth={isB ? '0.75' : '1'}
        opacity={isB ? '0.65' : '1'}
      />
      <rect
        x="198"
        y="126"
        width="68"
        height="40"
        fill="none"
        stroke="currentColor"
        strokeWidth={isB ? '0.75' : '1'}
        opacity={isB ? '0.65' : '1'}
      />
      {/* Cotas subordinadas */}
      <line
        x1="54"
        y1="30"
        x2="306"
        y2="30"
        stroke="currentColor"
        strokeWidth={isB ? '0.5' : '1'}
        opacity={isB ? '0.5' : '1'}
      />
      <line
        x1="54"
        y1="25"
        x2="54"
        y2="35"
        stroke="currentColor"
        strokeWidth={isB ? '0.5' : '1'}
        opacity={isB ? '0.5' : '1'}
      />
      <line
        x1="306"
        y1="25"
        x2="306"
        y2="35"
        stroke="currentColor"
        strokeWidth={isB ? '0.5' : '1'}
        opacity={isB ? '0.5' : '1'}
      />
      <text
        x="180"
        y="24"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Montserrat, sans-serif"
        fontSize="7.5"
        fontWeight="500"
        opacity={isB ? '0.6' : '1'}
      >
        5.20 m
      </text>
      <text
        x="180"
        y="190"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Montserrat, sans-serif"
        fontSize="7.5"
        fontWeight="600"
      >
        {isB ? 'CORTE 0.50 · PROYECCIÓN 0.15 · COTA 0.08' : 'TRAZO UNIFORME · SIN PROFUNDIDAD ESPACIAL'}
      </text>
    </svg>
  );
}

function ThresholdLessonDiagram({ state }) {
  const isB = state === 'B';
  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full h-auto block text-[var(--fg)]"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={isB ? 'Continuidad de plano y alero' : 'Abertura puntual'}
    >
      {!isB ? (
        <>
          {/* Volumen cerrado con ventana chica sin alero */}
          <path
            d="M 44 166 L 44 56 L 214 56 L 214 96 M 214 132 L 214 166 L 324 166"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <line x1="214" y1="96" x2="214" y2="132" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          {/* Sol de verano entrando sin control */}
          <line x1="258" y1="24" x2="188" y2="148" stroke="currentColor" strokeWidth="1.2" />
          <text x="268" y="34" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="600">
            VERANO 75°
          </text>
          <text x="180" y="190" textAnchor="middle" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="600">
            LÍMITE RÍGIDO · SIN PROTECCIÓN SOLAR
          </text>
        </>
      ) : (
        <>
          {/* Techo con alero en voladizo + piso continuo interior-exterior */}
          <path
            d="M 44 166 L 44 56 L 266 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          {/* Piso continuo interior-exterior */}
          <line x1="44" y1="166" x2="324" y2="166" stroke="currentColor" strokeWidth="2.2" />
          {/* Carpintería piso-techo */}
          <line x1="206" y1="56" x2="206" y2="166" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          {/* Sol verano bloqueado por alero */}
          <line x1="286" y1="20" x2="254" y2="56" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="254" cy="56" r="2.5" fill="currentColor" />
          <text x="290" y="28" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7" fontWeight="600">
            VERANO
          </text>
          {/* Sol invierno ingresa al interior */}
          <line x1="316" y1="74" x2="128" y2="164" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" />
          <text x="294" y="96" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7" fontWeight="500">
            INVIERNO
          </text>
          <text x="180" y="190" textAnchor="middle" fill="currentColor" fontFamily="Montserrat, sans-serif" fontSize="7.5" fontWeight="600">
            ALERO PROTEGE EN VERANO · GANA SOL EN INVIERNO
          </text>
        </>
      )}
    </svg>
  );
}

const MICRO_LESSONS = [
  {
    id: 'luz',
    title: 'LECCIÓN 01 · CONTROL DE LUZ NATURAL',
    labelA: 'LUZ LATERAL DIRECTA',
    labelB: 'LUZ CENITAL TAMIZADA',
    descA:
      'El ingreso lateral sin control concentra la luminancia junto a la ventana y genera alto contraste y encandilamiento respecto del fondo del local.',
    descB:
      'El lucernario cenital con deflector distribuye la luz de manera uniforme sobre todo el plano de trabajo, eliminando sombras duras.',
    Diagram: LightLessonDiagram,
  },
  {
    id: 'linea',
    title: 'LECCIÓN 02 · JERARQUÍA DE LÍNEA EN PLANOS',
    labelA: 'ESPESOR ÚNICO',
    labelB: 'VALORIZACIÓN TÉCNICA',
    descA:
      'Cuando todos los trazos comparten el mismo espesor, el corte pierde lectura inmediata: lo seccionado, lo proyectado y las cotas compiten al mismo nivel.',
    descB:
      'Diferenciar corte (grueso), vista/proyección (fina) y cotas (subordinadas) permite leer estructura y profundidad espacial de un solo vistazo.',
    Diagram: LineWeightLessonDiagram,
  },
  {
    id: 'umbral',
    title: 'LECCIÓN 03 · RELACIÓN INTERIOR — EXTERIOR',
    labelA: 'ABERTURA PUNTUAL',
    labelB: 'PLANO CONTINUO + ALERO',
    descA:
      'Una ventana aislada sin protección recorta el vínculo espacial con el exterior y deja pasar la radiación solar alta de verano.',
    descB:
      'Prolongar el solado y proyectar un alero dimensionado protege del sol alto estival mientras permite la ganancia térmica del sol bajo invernal.',
    Diagram: ThresholdLessonDiagram,
  },
];

function MicroLessonsModule() {
  const [states, setStates] = useState({ luz: 'A', linea: 'A', umbral: 'A' });

  const setLessonState = (id, val) => {
    setStates((prev) => ({ ...prev, [id]: val }));
  };

  return (
    <div>
      <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
        <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
          03 / MICRO-LECCIONES VISUALES — COMPARADOR DE CRITERIO PROYECTUAL
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--fg)] border-b border-[var(--fg)]">
        {MICRO_LESSONS.map((lesson) => {
          const current = states[lesson.id];
          const Diagram = lesson.Diagram;
          return (
            <div key={lesson.id} className="px-4 md:px-6 py-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <h3 className="m-0 font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)]">
                  {lesson.title}
                </h3>

                {/* Switch ESTADO A / ESTADO B */}
                <div className="grid grid-cols-2 border border-[var(--fg)] divide-x divide-[var(--fg)]">
                  <button
                    type="button"
                    onClick={() => setLessonState(lesson.id, 'A')}
                    className={`px-2 py-2 font-medium text-[9px] tracking-[0.14em] uppercase border-0 cursor-pointer transition-colors duration-150 ${
                      current === 'A'
                        ? 'bg-[var(--fg)] text-[var(--bg)]'
                        : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                    }`}
                  >
                    A · {lesson.labelA}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLessonState(lesson.id, 'B')}
                    className={`px-2 py-2 font-medium text-[9px] tracking-[0.14em] uppercase border-0 cursor-pointer transition-colors duration-150 ${
                      current === 'B'
                        ? 'bg-[var(--fg)] text-[var(--bg)]'
                        : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                    }`}
                  >
                    B · {lesson.labelB}
                  </button>
                </div>

                {/* Diagrama SVG */}
                <div className="w-full border border-[var(--rule)] p-2 bg-[var(--bg)]">
                  <Diagram state={current} />
                </div>
              </div>

              <p className="m-0 font-normal text-[12px] leading-[1.65] text-[var(--fg)]/85">
                {current === 'A' ? lesson.descA : lesson.descB}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   VISTA PRINCIPAL APRENDER
   ========================================================= */
export function AprenderView({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <section
      id="aprender-view"
      aria-label="Aprender — Laboratorio de Arquitectura y Obra"
      className="arch-cut-enter w-full bg-[var(--bg)] text-[var(--fg)]"
    >
      {/* Encabezado superior delimitado por líneas de 1px */}
      <div className="w-full border-b border-[var(--fg)] px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-1.5 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
        >
          ← VOLVER
        </button>

        <span className="font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--fg)] text-right">
          APRENDER &nbsp;·&nbsp; LABORATORIO DE ARQUITECTURA &amp; OBRA
        </span>
      </div>

      <StairLabModule />
      <ConstructionSequenceModule />
      <MicroLessonsModule />
    </section>
  );
}
