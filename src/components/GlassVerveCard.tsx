import React, { useState } from 'react';
import { Lock, Unlock, Copy, Check, RotateCw } from 'lucide-react';

interface GlassVerveCardProps {
  tiltX: number;
  tiltY: number;
  active: boolean;
}

/**
 * Frosted glass OPay Verve debit card levitating above the model's cupped hands.
 * Features the iconic Lagos skyline & Lekki-Ikoyi Link Bridge vector artwork,
 * realistic glass specular sheen, interactive 3D pointer tilt, and flip-to-inspect.
 */
export function GlassVerveCard({ tiltX, tiltY, active }: GlassVerveCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText('5061 0512 8840 2914').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleFreeze = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFrozen((prev) => !prev);
  };

  return (
    <div
      className={`relative transition-all duration-500 ease-out ${
        active
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-90 translate-y-6 pointer-events-none'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient emerald-violet light cast downward onto the model's cupped palms */}
      <div
        className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[78%] h-8 rounded-full blur-xl opacity-75"
        style={{
          background: frozen
            ? 'radial-gradient(ellipse at center, rgba(96,165,250,0.45) 0%, transparent 72%)'
            : 'radial-gradient(ellipse at center, rgba(167,139,250,0.42) 0%, rgba(16,185,129,0.28) 52%, transparent 78%)',
        }}
      />

      <div
        className="animate-float-card"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          role="button"
          tabIndex={active ? 0 : -1}
          aria-label={flipped ? 'Flip card back to front' : 'Inspect glass OPay Verve card'}
          onClick={() => setFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          className="relative w-[228px] h-[144px] sm:w-[258px] sm:h-[162px] lg:w-[274px] lg:h-[172px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5de8b5] rounded-[14px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tiltY * 14}deg) rotateY(${tiltX * 16 + (flipped ? 180 : 0)}deg)`,
            transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* FRONT FACE */}
          <div
            className={`verve-glass-card absolute inset-0 rounded-[14px] overflow-hidden ${
              frozen ? 'saturate-50 brightness-95' : ''
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Moving specular reflection sheen */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[14px]">
              <div
                className="animate-sheen absolute -inset-y-8 left-0 w-24"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.48) 50%, transparent 100%)',
                }}
              />
            </div>

            {/* Subtle top-left warm prism wash */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 18% 44%, rgba(251, 191, 36, 0.22) 0%, transparent 32%), radial-gradient(circle at 86% 22%, rgba(255, 255, 255, 0.55) 0%, transparent 38%), linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(235,244,242,0.08) 72%, rgba(88, 72, 168, 0.42) 100%)',
              }}
            />

            {/* Top Brand Row */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <div className="flex items-center gap-1.5">
                <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                  <path
                    d="M14 3.5C8.201 3.5 3.5 8.201 3.5 14C3.5 19.799 8.201 24.5 14 24.5C19.799 24.5 24.5 19.799 24.5 14C24.5 8.201 19.799 3.5 14 3.5ZM14 19.2C11.128 19.2 8.8 16.872 8.8 14C8.8 11.128 11.128 8.8 14 8.8C16.872 8.8 19.2 11.128 19.2 14C19.2 16.872 16.872 19.2 14 19.2Z"
                    fill="#00b875"
                  />
                  <rect x="2.5" y="12" width="7.2" height="4" rx="2" fill="#1e2a5a" />
                </svg>
                <span className="font-display text-[15px] font-bold tracking-tight text-[#1a2856]">
                  OPay
                </span>
              </div>

              <div className="flex flex-col items-end leading-none">
                <span className="font-display text-[14px] font-extrabold tracking-tight text-[#143a52] flex items-center">
                  <span className="inline-block w-3 h-3 rounded-full bg-[#e11d48] -mr-1 opacity-90" />
                  <span className="relative z-10">Verve</span>
                </span>
                <span className="mt-1 text-[6.5px] font-semibold tracking-[0.22em] text-[#294c5b]/80">
                  DEBIT
                </span>
              </div>
            </div>

            {/* Lagos Skyline & Lekki-Ikoyi Link Bridge Illustration */}
            <svg
              viewBox="0 0 280 112"
              className="absolute inset-x-0 bottom-0 w-full h-[66%]"
              fill="none"
              aria-hidden="true"
            >
              {/* Soft warm sun glow */}
              <circle cx="48" cy="36" r="14" fill="url(#sunGrad)" opacity="0.9" />
              {/* Minimal floating clouds */}
              <path
                d="M110 24h24a5 5 0 0 0 0-10 6 6 0 0 0-11-2 4.5 4.5 0 0 0-13 3.5V24Z"
                fill="rgba(255,255,255,0.62)"
              />
              <path
                d="M188 18h18a4 4 0 0 0 0-8 5 5 0 0 0-9-1.5 3.5 3.5 0 0 0-9 2.5v7Z"
                fill="rgba(255,255,255,0.5)"
              />
              {/* Tiny distant birds / accents */}
              <circle cx="96" cy="40" r="2.2" fill="#00b875" opacity="0.55" />
              <circle cx="195" cy="45" r="2.4" fill="#3b82f6" opacity="0.45" />
              <circle cx="164" cy="28" r="1.8" fill="#1e293b" opacity="0.3" />

              {/* Left: National Theatre inspired dome */}
              <path
                d="M28 86 L46 68 L74 68 L92 86 Z"
                fill="#0d6e6e"
                fillOpacity="0.28"
                stroke="#0f4c5c"
                strokeWidth="1.2"
              />
              <path d="M36 86 V74 M44 86 V70 M52 86 V68 M60 86 V68 M68 86 V70 M76 86 V74 M84 86 V78" stroke="#0f4c5c" strokeWidth="1.1" opacity="0.7" />
              <ellipse cx="60" cy="86" rx="34" ry="4" fill="#1e2b58" fillOpacity="0.25" />

              {/* Center: Lekki-Ikoyi Link Bridge A-Frame Pylon */}
              <path d="M138 22 L123 86 M138 22 L153 86" stroke="#18325c" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M138 22 L138 86" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
              {/* Suspension cables */}
              <path
                d="M138 24 L86 86 M138 28 L98 86 M138 33 L109 86 M138 39 L118 86 M138 24 L190 86 M138 28 L178 86 M138 33 L167 86 M138 39 L158 86"
                stroke="#1d4d6b"
                strokeWidth="0.9"
                opacity="0.75"
              />
              {/* Green bridge crossbeam accent */}
              <rect x="131" y="56" width="14" height="3.2" rx="1" fill="#00b875" />

              {/* Right: Modern civic dome / cultural monument */}
              <path
                d="M196 86 C200 63, 212 56, 224 56 C236 56, 248 63, 252 86 Z"
                fill="url(#domeGrad)"
                stroke="#154759"
                strokeWidth="1.1"
              />
              <path d="M224 44 V56" stroke="#154759" strokeWidth="1.3" />
              <circle cx="224" cy="44" r="2.2" fill="#00b875" />
              <path d="M206 86 C209 68, 216 61, 224 61 C232 61, 239 68, 242 86" stroke="#00b875" strokeWidth="1" opacity="0.65" />

              {/* Horizontal bridge deck */}
              <rect x="0" y="85" width="280" height="3.5" fill="#1b3c60" opacity="0.88" />

              {/* Deep indigo-emerald bottom rim matching screenshot */}
              <rect x="0" y="88.5" width="280" height="24" fill="url(#bottomRim)" />
              <rect x="0" y="96" width="280" height="16" fill="#231b5e" fillOpacity="0.82" />
              {/* Subtle water reflection dashes */}
              <path d="M112 94 h52 M122 99 h32 M44 95 h24 M208 95 h28" stroke="#5de8b5" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />

              <defs>
                <radialGradient id="sunGrad" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#fde047" />
                  <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="domeGrad" x1="224" y1="56" x2="224" y2="86" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#0e7490" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="bottomRim" x1="0" y1="88" x2="280" y2="112" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#065f46" stopOpacity="0.55" />
                  <stop offset="48%" stopColor="#1e3a8a" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#312e81" stopOpacity="0.88" />
                </linearGradient>
              </defs>
            </svg>

            {/* Frozen overlay indicator */}
            {frozen && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#062d42]/45 backdrop-blur-[2px]">
                <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0b3c52] shadow-md">
                  <Lock className="w-3 h-3" />
                  Card frozen
                </span>
              </div>
            )}
          </div>

          {/* BACK FACE (Interactive Flip) */}
          <div
            className="absolute inset-0 rounded-[14px] overflow-hidden border border-white/40 p-4 flex flex-col justify-between text-white shadow-2xl"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(145deg, rgba(6, 56, 48, 0.96) 0%, rgba(12, 34, 64, 0.96) 100%)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest text-white/60">
                OPAY VERVE GLASS
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#5de8b5]">
                <RotateCw className="w-3 h-3" /> Flip
              </span>
            </div>

            <div>
              <p className="font-mono text-[13px] tracking-[0.14em] text-white tabular-nums">
                5061 •••• •••• 2914
              </p>
              <div className="mt-1.5 flex items-center gap-5 text-[10px] text-white/70 font-mono tabular-nums">
                <span>EXP 09/29</span>
                <span>CVV •••</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/14 hover:bg-white/22 px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3 h-3 text-[#5de8b5]" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied' : 'Copy number'}
              </button>
              <button
                type="button"
                onClick={handleFreeze}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  frozen
                    ? 'bg-[#5de8b5] text-[#05362e]'
                    : 'bg-white/14 hover:bg-white/22 text-white'
                }`}
              >
                {frozen ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {frozen ? 'Unfreeze' : 'Freeze'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle hint below card */}
      <p className="mt-3 text-center text-[11px] font-medium tracking-wide text-white/60 pointer-events-none select-none">
        Click card to flip
      </p>
    </div>
  );
}
