'use client';

import React from 'react';
import { Check } from 'lucide-react';

export interface SectionProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  isActive?: boolean;
}

/**
 * SVG circular progress ring (0 -> 100%) in Mindsmith Orchid #009179,
 * switching to a clean checkmark state when percent === 100.
 */
export function SectionProgressRing({
  percent,
  size = 24,
  strokeWidth = 2.5,
  isActive = false,
}: SectionProgressRingProps) {
  const clamped = Number.isFinite(percent) ? Math.max(0, Math.min(100, Math.round(percent))) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  if (clamped >= 100) {
    return (
      <span
        aria-label="مكتمل ١٠٠٪"
        className="inline-flex items-center justify-center rounded-full bg-[#009179] text-white shrink-0"
        style={{ width: size, height: size }}
      >
        <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      aria-label={`نسبة التقدم ${clamped}٪`}
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isActive ? '#B8DDD5' : '#D3D3D3'}
          strokeWidth={strokeWidth}
        />
        {clamped > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#009179"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
        )}
      </svg>
      {clamped > 0 && (
        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-[#163A3A]">
          {clamped}
        </span>
      )}
    </span>
  );
}
