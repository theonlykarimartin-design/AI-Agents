import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import type { WashingtonRegionId } from '../types/itinerary';

interface ResilientImageProps {
  src?: string;
  alt: string;
  regionId?: WashingtonRegionId;
  className?: string;
  fallbackTitle?: string;
}

function CoastalDuneIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Long Beach Peninsula coastal dunes and lighthouse headland"
    >
      <defs>
        <linearGradient id="coastSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCE6E3" />
          <stop offset="65%" stopColor="#EFF3F0" />
          <stop offset="100%" stopColor="#F6F4EE" />
        </linearGradient>
        <linearGradient id="coastSea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4F7470" />
          <stop offset="100%" stopColor="#2E4C49" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#coastSky)" />
      <circle cx="310" cy="68" r="24" fill="#F6E7CB" opacity="0.9" />
      <path d="M0 170 Q95 148 190 165 T400 158 L400 225 L0 225 Z" fill="url(#coastSea)" />
      <path d="M0 162 L90 132 L145 142 L175 170 L0 175 Z" fill="#2A4038" />
      <rect x="74" y="114" width="8" height="24" fill="#F8F9F7" />
      <polygon points="73,114 83,114 78,106" fill="#B45309" />
      <path d="M0 212 Q120 194 240 214 T400 202 L400 300 L0 300 Z" fill="#D9D4C7" />
      <path d="M0 238 Q140 216 265 244 T400 232 L400 300 L0 300 Z" fill="#6D846E" opacity="0.55" />
      <path d="M55 258 L350 228" stroke="#8C7A65" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 4" />
    </svg>
  );
}

function VineyardValleyIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Walla Walla Valley rolling foothills and shaded vineyard rows"
    >
      <defs>
        <linearGradient id="valleySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6EAE2" />
          <stop offset="100%" stopColor="#F5F2E8" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#valleySky)" />
      <circle cx="96" cy="76" r="26" fill="#EED9B3" />
      <path d="M0 160 Q110 112 225 145 T400 128 L400 215 L0 215 Z" fill="#8C9E82" opacity="0.65" />
      <path d="M0 185 Q150 148 290 182 T400 168 L400 300 L0 300 Z" fill="#5D7759" />
      <path d="M0 218 Q130 188 270 220 T400 206 L400 300 L0 300 Z" fill="#3D5942" />
      <g stroke="#DCE4D8" strokeWidth="1.5" opacity="0.7">
        <line x1="30" y1="295" x2="140" y2="210" />
        <line x1="95" y1="295" x2="185" y2="212" />
        <line x1="165" y1="295" x2="230" y2="214" />
        <line x1="235" y1="295" x2="275" y2="214" />
        <line x1="305" y1="295" x2="322" y2="212" />
      </g>
    </svg>
  );
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  regionId,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src && regionId === 'long-beach-coast') {
    return <CoastalDuneIllustration />;
  }

  if (!src && regionId === 'walla-walla-wine') {
    return <VineyardValleyIllustration />;
  }

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#E4EBE6] to-[#D4DFD8] text-[#284236] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-7 h-7 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
