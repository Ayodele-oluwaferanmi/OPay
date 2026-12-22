import React from 'react';
import { OpaySquircleBadge } from './OpayLogo';

interface NairaNoteProps {
  denom: '200' | '500' | '1000';
  className?: string;
}

/**
 * Stylized Nigerian Naira note illustration with translucent glass sheen.
 * Designed to dangle cleanly beneath the suspended white OPay squircle badges.
 */
export function NairaNote({ denom, className = '' }: NairaNoteProps) {
  const palette = {
    '200': {
      bg: 'from-[#d9b8a9] via-[#c78f78] to-[#9b5b49]',
      ink: '#3f2018',
      accent: '#7f3f31',
      stripe: '#e8d0be',
    },
    '500': {
      bg: 'from-[#bfd8df] via-[#8eb8c7] to-[#4f7c8e]',
      ink: '#173440',
      accent: '#2c5a6c',
      stripe: '#d9ecf1',
    },
    '1000': {
      bg: 'from-[#ded1b4] via-[#b7aa86] to-[#6f7e70]',
      ink: '#213328',
      accent: '#3e5d4a',
      stripe: '#eee6d2',
    },
  }[denom];

  return (
    <div
      className={`relative w-[44px] h-[64px] rounded-[4px] bg-gradient-to-br ${palette.bg} shadow-[0_12px_24px_rgba(0,18,15,0.42)] border border-white/45 overflow-hidden select-none ${className}`}
    >
      {/* Subtle guilloche band */}
      <div
        className="absolute inset-x-0 top-3 h-4 opacity-50"
        style={{
          background: `repeating-linear-gradient(90deg, ${palette.stripe} 0px, ${palette.stripe} 2px, transparent 2px, transparent 5px)`,
        }}
      />
      {/* Central portrait medallion */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-7 rounded-full opacity-40"
        style={{ backgroundColor: palette.accent }}
      />
      {/* Inner frame */}
      <div className="absolute inset-[3px] rounded-[2px] border border-white/35" />
      {/* Denomination stamp */}
      <div
        className="absolute top-1.5 left-1.5 font-mono text-[8px] font-bold leading-none tabular-nums"
        style={{ color: palette.ink }}
      >
        ₦{denom}
      </div>
      <div
        className="absolute bottom-1.5 right-1.5 font-mono text-[7px] font-bold leading-none tabular-nums opacity-85"
        style={{ color: palette.ink }}
      >
        CBN
      </div>
      {/* Specular glossy highlight */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-white/40" />
    </div>
  );
}

interface HangingCharmsProps {
  parallaxX: number;
  parallaxY: number;
  mode: 'card' | 'coin' | 'drop';
}

/**
 * Suspended thin white strings with OPay squircle badges and dangling Naira notes,
 * faithfully recreating the editorial studio staging around the portrait.
 */
export function HangingCharms({ parallaxX, parallaxY, mode }: HangingCharmsProps) {
  const dimmed = mode === 'coin';

  return (
    <div
      className={`pointer-events-none fixed md:absolute inset-0 z-10 overflow-hidden transition-opacity duration-500 ${
        dimmed ? 'opacity-45' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Sweeping white curved string arc top-left matching reference */}
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMin slice"
      >
        {/* Top-left curved catenary string */}
        <path
          d="M170,-10 C250,220 430,290 610,210"
          fill="none"
          stroke="rgba(255,255,255,0.56)"
          strokeWidth="1.25"
        />
        {/* Left outer vertical drop line */}
        <line
          x1="408"
          y1="-10"
          x2="386"
          y2="372"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="1.35"
        />
        {/* Right diagonal string crossing toward bottom-right */}
        <line
          x1="1158"
          y1="-10"
          x2="1338"
          y2="820"
          stroke="rgba(255,255,255,0.58)"
          strokeWidth="1.35"
        />
        {/* Secondary gentle right upper string */}
        <path
          d="M1198,-10 Q1248,250 1308,525"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.1"
        />
      </svg>

      {/* Left Inner Charm: near model's right cheek/glasses */}
      <div
        className="hidden md:flex flex-col items-center absolute left-[38%] lg:left-[40.5%] top-[24%] lg:top-[25%] animate-pendulum-left-inner"
        style={{
          transform: `translate(${parallaxX * -12}px, ${parallaxY * -8}px)`,
        }}
      >
        <div className="relative rotate-[26deg]">
          <OpaySquircleBadge className="w-11 h-11 lg:w-12 lg:h-12" />
          <div className="absolute left-2 top-8 rotate-[-48deg]">
            <NairaNote denom="1000" />
          </div>
        </div>
      </div>

      {/* Left Outer Charm: below "Your money, in good hands." right edge */}
      <div
        className="hidden sm:flex flex-col items-center absolute left-[24%] lg:left-[25.5%] top-[41%] lg:top-[42%] animate-pendulum-left-outer"
        style={{
          transform: `translate(${parallaxX * -18}px, ${parallaxY * -6}px)`,
        }}
      >
        <OpaySquircleBadge className="w-11 h-11 lg:w-12 lg:h-12" />
        <div className="relative -mt-1.5 -ml-1 rotate-[-4deg]">
          <NairaNote denom="500" />
        </div>
        <div className="relative -mt-7 ml-2.5 rotate-[10deg] opacity-90 scale-[0.92]">
          <NairaNote denom="500" />
        </div>
      </div>

      {/* Right Charm: dangling diagonally on the right side */}
      <div
        className="hidden sm:flex flex-col items-center absolute right-[6.5%] lg:right-[7.5%] top-[59%] lg:top-[61%] animate-pendulum-right"
        style={{
          transform: `translate(${parallaxX * 16}px, ${parallaxY * -10}px)`,
        }}
      >
        <div className="rotate-[14deg] flex flex-col items-center">
          <OpaySquircleBadge className="w-12 h-12 lg:w-14 lg:h-14" />
          <div className="-mt-1 ml-3 rotate-[-12deg]">
            <NairaNote denom="200" />
          </div>
        </div>
      </div>
    </div>
  );
}
