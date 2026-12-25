import React from 'react';

export interface SalneraSealMarkProps {
  /** Render size utility or custom className */
  className?: string;
  /** 'color' keeps Gold/Emerald bevel notches; 'mono' outputs single-tone seal */
  variant?: 'color' | 'mono';
  /** 'auto' adapts with Tailwind dark: classes; force 'light' or 'dark' for fixed surfaces */
  surface?: 'auto' | 'light' | 'dark';
}

/**
 * SALNERA Sovereign Seal — Official Corporate Emblem.
 * Machined chamfered octagon with exact 45° sculpted "S" and opposing
 * Meridian Gold & Signal Emerald bevel notches (180° rotational symmetry).
 */
export function SalneraSealMark({
  className = 'w-9 h-9',
  variant = 'color',
  surface = 'auto',
}: SalneraSealMarkProps) {
  const sealFillClass =
    surface === 'dark'
      ? 'fill-[#F6F5F0]'
      : surface === 'light'
        ? 'fill-[#0C0F0E]'
        : 'fill-[#0C0F0E] dark:fill-[#F6F5F0]';

  const cutStrokeClass =
    surface === 'dark'
      ? 'stroke-[#0C0F0E]'
      : surface === 'light'
        ? 'stroke-[#F6F5F0]'
        : 'stroke-[#F6F5F0] dark:stroke-[#0C0F0E]';

  const emeraldStrokeClass =
    surface === 'dark'
      ? 'stroke-[#059669]'
      : surface === 'light'
        ? 'stroke-[#10B981]'
        : 'stroke-[#10B981] dark:stroke-[#059669]';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Precision-machined chamfered octagon */}
      <path
        d="M21 8H43L56 21V43L43 56H21L8 43V21L21 8Z"
        className={sealFillClass}
      />

      {variant === 'color' && (
        <>
          <path
            d="M41.5 13.5L50.5 22.5"
            stroke="#C8A24A"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
          <path
            d="M13.5 41.5L22.5 50.5"
            className={emeraldStrokeClass}
            strokeWidth="2.6"
            strokeLinecap="square"
          />
        </>
      )}

      {/* Sculpted 45° chamfered "S" */}
      <path
        d="M44 20H24.5L20.5 24V28L24.5 32H39.5L43.5 36V40L39.5 44H20"
        className={cutStrokeClass}
        strokeWidth="5.2"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export interface SalneraSealLockupProps {
  className?: string;
  showTagline?: boolean;
  tagline?: string;
  variant?: 'color' | 'mono';
  surface?: 'auto' | 'light' | 'dark';
}

/**
 * SALNERA Horizontal Corporate Lockup — Ready for the standalone company website.
 */
export function SalneraSealLockup({
  className = '',
  showTagline = true,
  tagline = 'Data · AI · Engineering',
  variant = 'color',
  surface = 'auto',
}: SalneraSealLockupProps) {
  const textClass =
    surface === 'dark'
      ? 'text-[#F6F5F0]'
      : surface === 'light'
        ? 'text-[#0C0F0E]'
        : 'text-[#0C0F0E] dark:text-[#F6F5F0]';

  const subTextClass =
    surface === 'dark'
      ? 'text-[#9CA8A3]'
      : surface === 'light'
        ? 'text-[#4A5450]'
        : 'text-[#4A5450] dark:text-[#9CA8A3]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <SalneraSealMark className="w-9 h-9 shrink-0" variant={variant} surface={surface} />
      <div className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-[0.2em] ${textClass}`}>
          SALNERA
        </span>
        {showTagline && (
          <div className="flex items-center gap-2 mt-1">
            {variant === 'color' && <span className="w-3.5 h-[1.5px] bg-[#C8A24A] inline-block" />}
            <span className={`font-mono text-[9px] font-semibold uppercase tracking-[0.2em] ${subTextClass}`}>
              {tagline}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
