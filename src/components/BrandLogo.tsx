import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showText = true }) => {
  const iconDimension = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 64 64"
        className={`${iconDimension} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lmCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#lmCyanGrad)" />
        {/* Top bar of Newton's cradle */}
        <rect x="13" y="16" width="38" height="4.5" rx="2.25" fill="#FFFFFF" />
        {/* Strings */}
        <line x1="20" y1="20.5" x2="20" y2="41" stroke="#FFFFFF" strokeWidth="2.2" />
        <line x1="27" y1="20.5" x2="27" y2="41" stroke="#FFFFFF" strokeWidth="2.2" />
        <line x1="34" y1="20.5" x2="34" y2="41" stroke="#FFFFFF" strokeWidth="2.2" />
        <line x1="41" y1="20.5" x2="47.5" y2="39" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        {/* Pendulum spheres */}
        <circle cx="20" cy="43.5" r="3.6" fill="#FFFFFF" />
        <circle cx="27" cy="43.5" r="3.6" fill="#FFFFFF" />
        <circle cx="34" cy="43.5" r="3.6" fill="#FFFFFF" />
        <circle cx="48.2" cy="41.2" r="3.6" fill="#FFFFFF" />
      </svg>
      {showText && (
        <span className={`${textSize} font-bold tracking-tight text-slate-900 whitespace-nowrap`}>
          Learn<span className="text-blue-600">Momentum</span>
        </span>
      )}
    </div>
  );
};
