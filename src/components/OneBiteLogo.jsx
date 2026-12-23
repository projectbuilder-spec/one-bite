import React, { useState } from 'react';

/**
 * ONEBITE Logo Component
 * Renders the HD generated logo image (/images/onebite-logo-hd.png) or
 * falls back to an ultra-crisp vector SVG with the exact brand colors & icons:
 * - "ONE" in bright yellow (#FFD400) with pizza-slice "O"
 * - "BITE" in crisp white (#FFFFFF) with bitten burger on top of "B"
 */
export default function OneBiteLogo({ height = 46, preferImage = true, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (preferImage && !imgFailed) {
    return (
      <img
        src="/images/onebite-logo-hd.jpg"
        alt="ONEBITE Logo"
        style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
        className={`onebite-logo-img ${className}`}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 420 110"
      style={{ height: `${height}px`, width: 'auto' }}
      className={className}
      role="img"
      aria-label="ONEBITE"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pizza O */}
      <g transform="translate(10, 22)">
        <circle cx="38" cy="38" r="34" fill="none" stroke="#FFD400" strokeWidth="11" />
        {/* Pizza slices inside O */}
        <circle cx="38" cy="38" r="24" fill="#9E5B12" opacity="0.92" />
        {/* Cut lines */}
        <line x1="38" y1="14" x2="38" y2="62" stroke="#FFD400" strokeWidth="2.5" />
        <line x1="14" y1="38" x2="62" y2="38" stroke="#FFD400" strokeWidth="2.5" />
        <line x1="21" y1="21" x2="55" y2="55" stroke="#FFD400" strokeWidth="2.5" />
        <line x1="55" y1="21" x2="21" y2="55" stroke="#FFD400" strokeWidth="2.5" />
        {/* Pulled out slice */}
        <path d="M 38 38 L 16 25 A 25 25 0 0 1 25 16 Z" fill="#FFD400" />
        {/* Pepperoni / toppings */}
        <circle cx="46" cy="26" r="2.6" fill="#FFD400" />
        <circle cx="51" cy="44" r="2.6" fill="#FFD400" />
        <circle cx="30" cy="50" r="2.6" fill="#FFD400" />
        <circle cx="24" cy="36" r="2.2" fill="#FFD400" />
      </g>

      {/* NE in bright yellow */}
      <text
        x="86"
        y="86"
        fill="#FFD400"
        fontFamily="Outfit, sans-serif"
        fontWeight="900"
        fontSize="74"
        letterSpacing="-2"
      >
        NE
      </text>

      {/* Bitten Burger on top of B */}
      <g transform="translate(216, 4)">
        {/* Top bun with bite */}
        <path
          d="M 4 26 C 4 10, 46 10, 46 26 Z"
          fill="#FFFFFF"
        />
        {/* Bite cutout */}
        <circle cx="10" cy="14" r="7" fill="#0B0B0F" />
        <circle cx="18" cy="11" r="5" fill="#0B0B0F" />
        {/* Sesame seeds */}
        <circle cx="28" cy="16" r="1.4" fill="#0B0B0F" />
        <circle cx="35" cy="19" r="1.4" fill="#0B0B0F" />
        <circle cx="24" cy="21" r="1.4" fill="#0B0B0F" />
        {/* Patty / Pink-red filling */}
        <rect x="4" y="27.5" width="42" height="3.2" rx="1.6" fill="#F29CB8" />
      </g>

      {/* BITE in crisp white */}
      <text
        x="193"
        y="86"
        fill="#FFFFFF"
        fontFamily="Outfit, sans-serif"
        fontWeight="900"
        fontSize="74"
        letterSpacing="-1.5"
      >
        BITE
      </text>
    </svg>
  );
}
