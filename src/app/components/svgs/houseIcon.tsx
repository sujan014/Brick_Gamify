import React from 'react';

type Props = {
  size?: number | string;
  className?: string;
  roofColor?: string;
  wallColor?: string;
  title?: string;
};

// Default export: simple, accessible SVG house icon
export default function HouseSvg({
  size = 50,
  className = '',
  roofColor = '#22c55e', // green
  wallColor = '#fb923c', // orange
  title = 'House icon',
}: Props) {
  const ariaId = title; // ? `house-icon-${Math.random().toString(36).slice(2, 9)}` : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={ariaId}
      className={className}
      focusable={false}
    >
      {title ? <title id={ariaId}>{title}</title> : null}

      {/* Roof (triangle) */}
      <polygon points="32,8 8,28 56,28" fill={roofColor} />

      {/* House wall */}
      <rect
        x="12"
        y="28"
        width="40"
        height="28"
        rx="3"
        ry="3"
        fill={wallColor}
      />

      {/* Door */}
      <rect x="28" y="40" width="8" height="16" rx="1" fill="#8b5e3c" />

      {/* Left window */}
      <rect
        x="16"
        y="34"
        width="8"
        height="8"
        rx="1"
        fill="#ffffff"
        opacity="0.9"
      />
      <rect x="16" y="34" width="8" height="1.5" fill="#c8c8c8" opacity="0.6" />
      <rect x="19" y="34" width="1.5" height="8" fill="#c8c8c8" opacity="0.6" />

      {/* Right window */}
      <rect
        x="40"
        y="34"
        width="8"
        height="8"
        rx="1"
        fill="#ffffff"
        opacity="0.9"
      />
      <rect x="40" y="34" width="8" height="1.5" fill="#c8c8c8" opacity="0.6" />
      <rect x="43" y="34" width="1.5" height="8" fill="#c8c8c8" opacity="0.6" />
    </svg>
  );
}
