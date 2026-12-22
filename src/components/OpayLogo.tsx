import React from 'react';

interface OpayMarkProps {
  className?: string;
  innerColor?: string;
  ringColor?: string;
  accentColor?: string;
}

/**
 * Crisp geometric OPay ring emblem matching the notched O brand mark.
 */
export function OpayMark({
  className = 'w-6 h-6',
  innerColor = '#ffffff',
  ringColor = '#11c992',
  accentColor = '#046a5c',
}: OpayMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="15.5" fill={ringColor} />
      <path
        d="M18 6.5C11.649 6.5 6.5 11.649 6.5 18C6.5 24.351 11.649 29.5 18 29.5C24.351 29.5 29.5 24.351 29.5 18C29.5 11.649 24.351 6.5 18 6.5ZM18 23.2C15.128 23.2 12.8 20.872 12.8 18C12.8 15.128 15.128 12.8 18 12.8C20.872 12.8 23.2 15.128 23.2 18C23.2 20.872 20.872 23.2 18 23.2Z"
        fill={innerColor}
      />
      <rect x="4" y="15.3" width="9.8" height="5.4" rx="2.7" fill={accentColor} />
    </svg>
  );
}

/**
 * Compact dark glass square/rounded OPay mark for hanging badges & cards.
 */
export function OpaySquircleBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-[14px] bg-white/95 shadow-[0_14px_30px_rgba(0,22,18,0.34),inset_0_1px_0_rgba(255,255,255,1)] border border-white/80 flex items-center justify-center`}
    >
      <svg viewBox="0 0 36 36" fill="none" className="w-[68%] h-[68%]" aria-hidden="true">
        <path
          d="M18 5.5C11.096 5.5 5.5 11.096 5.5 18C5.5 24.904 11.096 30.5 18 30.5C24.904 30.5 30.5 24.904 30.5 18C30.5 11.096 24.904 5.5 18 5.5ZM18 23.8C14.797 23.8 12.2 21.203 12.2 18C12.2 14.797 14.797 12.2 18 12.2C21.203 12.2 23.8 14.797 23.8 18C23.8 21.203 21.203 23.8 18 23.8Z"
          fill="#00B875"
        />
        <rect x="4" y="15.2" width="10.2" height="5.6" rx="2.8" fill="#1D2B53" />
      </svg>
    </div>
  );
}

/**
 * Full wordmark matching the top-left Opay emblem in the showcase.
 */
export function OpayLogoPill({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="opay-glass-pill flex items-center gap-2 rounded-full pl-2 pr-4 py-1.5 cursor-pointer transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] whitespace-nowrap shrink-0"
      aria-label="Opay home"
    >
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-inner">
        <OpayMark className="w-5 h-5" ringColor="#ffffff" innerColor="#00b875" accentColor="#056456" />
      </span>
      <span className="font-display text-[15px] font-semibold tracking-tight text-white">
        Opay
      </span>
    </button>
  );
}
