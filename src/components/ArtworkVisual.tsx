import { useState } from 'react';
import type { GraphicPlateType } from '../data/portfolioData';

interface ArtworkVisualProps {
  image?: string;
  graphicPlate?: GraphicPlateType;
  alt: string;
  title: string;
  indexLabel?: string;
  className?: string;
  imgClassName?: string;
}

function SwissGridPlate({ title }: { title: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E10]"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="300" fill="#0E0E10" />
        {/* Architectural grid hairlines */}
        {[80, 160, 240, 320].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1="24"
            x2={x}
            y2="276"
            stroke="#27272A"
            strokeWidth="1"
          />
        ))}
        {[75, 150, 225].map((y) => (
          <line
            key={`h-${y}`}
            x1="28"
            y1={y}
            x2="372"
            y2={y}
            stroke="#27272A"
            strokeWidth="1"
          />
        ))}
        {/* Swiss specimen typographic forms */}
        <rect x="28" y="24" width="344" height="252" stroke="#3F3F46" strokeWidth="1" />
        <text
          x="44"
          y="138"
          fill="#F4F4F5"
          fontFamily="Archivo, sans-serif"
          fontWeight="700"
          fontSize="82"
          letterSpacing="-4"
        >
          Aa
        </text>
        <text
          x="176"
          y="64"
          fill="#A1A1AA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          NORD GROTESQUE
        </text>
        <text
          x="176"
          y="84"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          400 — 800 / VARIABLE
        </text>
        <rect x="240" y="150" width="80" height="75" fill="#F4F4F5" />
        <line x1="240" y1="150" x2="320" y2="225" stroke="#0E0E10" strokeWidth="1.5" />
        <circle cx="120" cy="212" r="36" stroke="#F4F4F5" strokeWidth="1.5" />
        <text
          x="44"
          y="258"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          0123456789  /  OPTICAL SPECIMEN 06
        </text>
      </svg>
    </div>
  );
}

function KineticWavePlate({ title }: { title: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B0D]"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="300" fill="#0B0B0D" />
        {Array.from({ length: 15 }).map((_, i) => {
          const offset = i * 9;
          const opacity = (0.18 + (i / 15) * 0.78).toFixed(2);
          return (
            <path
              key={i}
              d={`M 24 ${195 - offset * 0.55} C 110 ${70 + offset}, 190 ${250 - offset}, 280 ${110 + offset * 0.65} S 355 ${175 - offset * 0.4}, 376 ${130 + offset * 0.25}`}
              stroke="#F4F4F5"
              strokeOpacity={opacity}
              strokeWidth={i === 14 ? '1.6' : '0.9'}
            />
          );
        })}
        <line x1="24" y1="36" x2="376" y2="36" stroke="#27272A" strokeWidth="1" />
        <line x1="24" y1="264" x2="376" y2="264" stroke="#27272A" strokeWidth="1" />
        <text
          x="24"
          y="58"
          fill="#E4E4E7"
          fontFamily="Archivo, sans-serif"
          fontWeight="600"
          fontSize="14"
          letterSpacing="1.5"
        >
          KINETIK BIENNIAL
        </text>
        <text
          x="376"
          y="58"
          textAnchor="end"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          440 HZ — ZURICH
        </text>
        <text
          x="24"
          y="252"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          ACOUSTIC IDENTITY SYSTEM
        </text>
      </svg>
    </div>
  );
}

function MonogramSystemPlate({ title }: { title: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#101012]"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="300" fill="#101012" />
        <rect x="44" y="34" width="312" height="232" stroke="#27272A" strokeWidth="1" />
        {/* Architectural F geometric blocks */}
        <rect x="86" y="72" width="112" height="26" fill="#F4F4F5" />
        <rect x="86" y="72" width="26" height="156" fill="#F4F4F5" />
        <rect x="86" y="138" width="84" height="24" fill="#F4F4F5" />
        {/* Companion tabular lines */}
        <line x1="230" y1="74" x2="322" y2="74" stroke="#52525B" strokeWidth="1" />
        <line x1="230" y1="106" x2="322" y2="106" stroke="#27272A" strokeWidth="1" />
        <line x1="230" y1="138" x2="322" y2="138" stroke="#27272A" strokeWidth="1" />
        <line x1="230" y1="170" x2="322" y2="170" stroke="#27272A" strokeWidth="1" />
        <line x1="230" y1="202" x2="322" y2="202" stroke="#27272A" strokeWidth="1" />
        <text
          x="230"
          y="96"
          fill="#E4E4E7"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          FORMA LEDGER
        </text>
        <text
          x="230"
          y="128"
          fill="#A1A1AA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          Q1 — Q4 ARCHIVE
        </text>
        <text
          x="230"
          y="160"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          NET IRR  +24.6%
        </text>
        <text
          x="230"
          y="192"
          fill="#71717A"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          LP READ   98.0%
        </text>
        <rect x="230" y="216" width="92" height="12" fill="#27272A" />
        <rect x="230" y="216" width="68" height="12" fill="#F4F4F5" />
      </svg>
    </div>
  );
}

export function ArtworkVisual({
  image,
  graphicPlate,
  alt,
  title,
  indexLabel,
  className = '',
  imgClassName = '',
}: ArtworkVisualProps) {
  const [failed, setFailed] = useState(false);

  if (graphicPlate && !image) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          {graphicPlate === 'swiss-grid' && <SwissGridPlate title={title} />}
          {graphicPlate === 'kinetic-wave' && <KineticWavePlate title={title} />}
          {graphicPlate === 'monogram-system' && <MonogramSystemPlate title={title} />}
        </div>
      </div>
    );
  }

  if (!image || failed) {
    return (
      <div
        className={`flex flex-col justify-between bg-gradient-to-br from-[#141416] to-[#09090B] p-6 ${className}`}
      >
        <span className="font-mono text-xs text-zinc-500 tabular-nums">
          {indexLabel ?? 'Plate'}
        </span>
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-zinc-200">
            {title}
          </p>
          <p className="mt-1 text-xs text-zinc-500">Monochrome Editorial Plate</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#0D0D0F] ${className}`}>
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
}
