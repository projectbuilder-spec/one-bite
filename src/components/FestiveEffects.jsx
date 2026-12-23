import React from 'react';
import { Sparkles, Snowflake } from 'lucide-react';

const SNOWFLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.17) % 100}%`,
  delay: `${(i * 0.65) % 8}s`,
  duration: `${7 + (i % 6)}s`,
  size: `${10 + (i % 4) * 4}px`,
  isGold: i % 4 === 0,
}));

export function FestiveSnowOverlay() {
  return (
    <div className="festive-snow-overlay" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`snowflake ${flake.isGold ? 'snowflake-gold' : ''}`}
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
          }}
        >
          {flake.isGold ? '✦' : '❄'}
        </span>
      ))}
    </div>
  );
}

export function FestiveBanner({ title, subtitle }) {
  return (
    <div className="festive-banner">
      <div className="festive-banner-lights" aria-hidden="true" />
      <div className="container festive-banner-inner">
        <div className="festive-banner-badge">
          <Snowflake size={15} />
          <span>Winter · Christmas &amp; New Year</span>
          <Sparkles size={15} />
        </div>
        <div className="festive-banner-text">
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
      </div>
    </div>
  );
}
