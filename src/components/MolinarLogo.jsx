import React from 'react'

/**
 * Molinar Design Inc. logo — SVG roofline + wordmark.
 * Accepts `color` and `size` props for flexible usage across
 * dark/light backgrounds and different scales.
 */
export default function MolinarLogo({ color = '#F7F5F1', size = 32 }) {
  const w = size * 4.2
  const h = size

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Molinar Design Inc."
      role="img"
    >
      {/* Roofline icon */}
      <line
        x1="16" y1="28"
        x2="52" y2="6"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="square"
      />
      <line
        x1="52" y1="6"
        x2="88" y2="26"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="square"
      />

      {/* MOLINAR wordmark */}
      <text
        x="0" y="50"
        fontFamily="'Inter', sans-serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="3"
        fill={color}
      >
        MOLINAR
      </text>

      {/* DESIGN INC. with flanking rules */}
      <line x1="0"   y1="59" x2="20"  y2="59" stroke={color} strokeWidth="0.8" opacity="0.45" />
      <text
        x="23" y="62"
        fontFamily="'Inter', sans-serif"
        fontWeight="300"
        fontSize="7.5"
        letterSpacing="4.5"
        fill={color}
        opacity="0.75"
      >
        DESIGN INC.
      </text>
      <line x1="90"  y1="59" x2="110" y2="59" stroke={color} strokeWidth="0.8" opacity="0.45" />
    </svg>
  )
}
