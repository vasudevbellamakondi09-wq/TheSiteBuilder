import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
}

export default function Logo({ size = 48, className = '', showText = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          {/* Main Color Gradients */}
          <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>
          <linearGradient id="teal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="navy-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="arrow-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          
          {/* Shadow filters for depth */}
          <filter id="drop-shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* 1. BACKDROP GRAPHICS (Skyscraper building lines in the background) */}
        {/* Left tall facade of corporate building */}
        <path d="M100,28 L68,44 L68,78 L100,62 Z" fill="url(#blue-gradient)" opacity="0.9" />
        {/* Right tall facade with windows pattern */}
        <path d="M100,28 L132,44 L132,78 L100,62 Z" fill="url(#navy-gradient)" opacity="0.95" />
        
        {/* Grid-like Window matrix on right facade */}
        <line x1="108" y1="38" x2="108" y2="58" stroke="url(#cyan-gradient)" strokeWidth="1.5" opacity="0.4" />
        <line x1="116" y1="42" x2="116" y2="62" stroke="url(#cyan-gradient)" strokeWidth="1.5" opacity="0.4" />
        <line x1="124" y1="46" x2="124" y2="66" stroke="url(#cyan-gradient)" strokeWidth="1.5" opacity="0.4" />
        
        <line x1="100" y1="42" x2="132" y2="58" stroke="url(#cyan-gradient)" strokeWidth="1" opacity="0.2" />
        <line x1="100" y1="50" x2="132" y2="66" stroke="url(#cyan-gradient)" strokeWidth="1" opacity="0.2" />

        {/* 2. ISOMETRIC "S" (Left-aligned corporate structure block) */}
        {/* Upper face of S-block */}
        <path d="M68,54 L44,65 L68,76 L92,65 Z" fill="url(#cyan-gradient)" />
        {/* Left side face of S-block */}
        <path d="M44,65 L44,115 L68,126 L68,76 Z" fill="url(#blue-gradient)" />
        {/* Front-right face of S-block */}
        <path d="M68,76 L92,65 L92,115 L68,126 Z" fill="url(#navy-gradient)" />
        {/* Cutout/Groove overlaying 'S' to emphasize the S letter curves */}
        <path d="M44,80 L68,91 L92,80" stroke="#090d16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
        <path d="M44,95 L68,106 L92,95" stroke="url(#cyan-gradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />

        {/* 3. ISOMETRIC "B" (Right-aligned corporate structure block) */}
        {/* Upper face of B-block */}
        <path d="M132,54 L108,65 L132,76 L156,65 Z" fill="url(#teal-gradient)" />
        {/* Left face of B-block */}
        <path d="M108,65 L108,115 L132,126 L132,76 Z" fill="url(#blue-gradient)" />
        {/* Front-right face of B-block */}
        <path d="M132,76 L156,65 L156,115 L132,126 Z" fill="url(#navy-gradient)" />
        {/* Slices overlaying 'B' to emphasize chambers of letter B */}
        <path d="M108,80 C114,83 126,83 132,80 C138,83 150,83 156,80" stroke="#090d16" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <path d="M108,95 C114,98 126,98 132,95 C138,98 150,98 156,95" stroke="url(#teal-gradient)" strokeWidth="4" strokeLinecap="round" opacity="0.8" />


        {/* 4. DYNAMIC GROWTH ARROW CURVING UPWARDS (Focal point) */}
        {/* Sweeping curve of the arrow stem */}
        <path
          d="M60,105 C75,90 90,70 120,50 L124,54 C94,74 79,94 64,109 Z"
          fill="url(#arrow-gradient)"
          filter="url(#drop-shadow)"
        />
        {/* High-impact 3D Arrow Head */}
        <path
          d="M110,40 L135,46 L122,68 L116,56 L104,50 Z"
          fill="url(#arrow-gradient)"
          filter="url(#drop-shadow)"
        />
        {/* Arrow Core glow effect */}
        <path
          d="M64,107 C76,93 88,75 118,53"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
      {showText && (
        <span className="logo-text">
          TheSiteBuilders<span className="logo-dot">.</span>
        </span>
      )}
    </div>
  );
}
