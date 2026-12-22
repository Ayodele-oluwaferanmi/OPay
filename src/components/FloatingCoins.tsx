import React, { useState } from 'react';
import { OpayMark } from './OpayLogo';

interface FloatingCoinsProps {
  active: boolean;
  tiltX: number;
  tiltY: number;
}

const COIN_BUCKETS = [
  { label: 'Emergency', apy: '15%', balance: '₦420,000', tone: 'gold' as const },
  { label: 'OWealth', apy: '15%', balance: '₦1,180,500', tone: 'emerald' as const },
  { label: 'Rent Goal', apy: '18%', balance: '₦650,000', tone: 'mint' as const },
];

function SculptedCoin({
  size,
  tone,
  label,
}: {
  size: string;
  tone: 'gold' | 'emerald' | 'mint';
  label: string;
}) {
  const styles = {
    gold: 'from-[#fff6cc] via-[#f0c75e] to-[#a97817] border-[#fff3b8]/85 text-[#533900]',
    emerald: 'from-[#a7f3d0] via-[#10b981] to-[#045a44] border-[#d1fae5]/85 text-[#013227]',
    mint: 'from-[#f0fdf4] via-[#6ee7b7] to-[#0f766e] border-white/85 text-[#053b31]',
  }[tone];

  return (
    <div
      className={`${size} rounded-full bg-gradient-to-br ${styles} border-2 flex flex-col items-center justify-center shadow-[0_20px_44px_rgba(0,22,18,0.48),inset_0_2px_6px_rgba(255,255,255,0.75)] relative overflow-hidden`}
    >
      {/* Inner coin rim */}
      <div className="absolute inset-1.5 rounded-full border border-current/25 pointer-events-none" />
      <OpayMark
        className="w-[42%] h-[42%] mb-0.5"
        ringColor={tone === 'gold' ? '#5e3f04' : '#064e3b'}
        innerColor="rgba(255,255,255,0.9)"
        accentColor={tone === 'gold' ? '#f5c74c' : '#00b875'}
      />
      <span className="font-mono text-[9px] font-bold tracking-tight tabular-nums leading-none">
        {label}
      </span>
      <div className="pointer-events-none absolute -inset-2 bg-gradient-to-tr from-transparent via-white/30 to-transparent" />
    </div>
  );
}

/**
 * Interactive floating savings coins centerpiece shown when the user selects "Coin".
 */
export function FloatingCoins({ active, tiltX, tiltY }: FloatingCoinsProps) {
  const [selected, setSelected] = useState(1);

  return (
    <div
      className={`relative flex flex-col items-center transition-all duration-500 ease-out ${
        active
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-90 translate-y-6 pointer-events-none'
      }`}
    >
      {/* Warm gold-emerald aura on her palms */}
      <div
        className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-[260px] h-10 rounded-full blur-xl opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(240,199,94,0.48) 0%, rgba(16,185,129,0.34) 55%, transparent 78%)',
        }}
      />

      {/* Orbiting 3-coin composition */}
      <div
        className="relative w-[260px] h-[168px] sm:w-[290px] sm:h-[180px] flex items-center justify-center"
        style={{
          transform: `translate(${tiltX * 12}px, ${tiltY * 8}px)`,
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Left coin */}
        <button
          type="button"
          onClick={() => setSelected(0)}
          className={`absolute left-1 top-9 cursor-pointer transition-transform duration-300 animate-coin-orbit-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] rounded-full ${
            selected === 0 ? 'scale-110 z-20' : 'scale-95 z-10 hover:scale-105'
          }`}
          aria-label="Inspect Emergency savings coin"
        >
          <SculptedCoin size="w-[74px] h-[74px]" tone="gold" label="₦420k" />
        </button>

        {/* Center primary coin */}
        <button
          type="button"
          onClick={() => setSelected(1)}
          className={`relative cursor-pointer transition-transform duration-300 animate-coin-orbit-a focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] rounded-full ${
            selected === 1 ? 'scale-110 z-30' : 'scale-95 z-10 hover:scale-105'
          }`}
          aria-label="Inspect OWealth savings coin"
        >
          <SculptedCoin size="w-[96px] h-[96px]" tone="emerald" label="15% p.a." />
        </button>

        {/* Right coin */}
        <button
          type="button"
          onClick={() => setSelected(2)}
          className={`absolute right-1 top-7 cursor-pointer transition-transform duration-300 animate-coin-orbit-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] rounded-full ${
            selected === 2 ? 'scale-110 z-20' : 'scale-95 z-10 hover:scale-105'
          }`}
          style={{ animationDelay: '0.8s' }}
          aria-label="Inspect Rent Goal savings coin"
        >
          <SculptedCoin size="w-[76px] h-[76px]" tone="mint" label="₦650k" />
        </button>
      </div>

      {/* Clean unboxed single-line readout below coins */}
      <div className="mt-2 flex items-center gap-2 text-[12px] font-medium text-white/90 bg-[#01342c]/65 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1">
        <span>{COIN_BUCKETS[selected].label}</span>
        <span aria-hidden="true" className="text-white/40">·</span>
        <span className="font-mono tabular-nums text-[#5de8b5]">{COIN_BUCKETS[selected].balance}</span>
        <span aria-hidden="true" className="text-white/40">·</span>
        <span className="font-mono tabular-nums text-white/75">{COIN_BUCKETS[selected].apy} p.a.</span>
      </div>
    </div>
  );
}
