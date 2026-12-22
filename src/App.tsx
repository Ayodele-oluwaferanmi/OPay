import React, { useState, useCallback, useEffect } from 'react';
import { OpayLogoPill } from './components/OpayLogo';
import { GlassVerveCard } from './components/GlassVerveCard';
import { HangingCharms } from './components/HangingCharms';
import { FloatingCoins } from './components/FloatingCoins';
import { DropStage } from './components/DropStage';
import { AccountModal, HowItWorksModal } from './components/AccountModal';
import { SectionViews } from './components/SectionViews';

type HeroMode = 'card' | 'coin' | 'drop';
type NavTab = 'Card' | 'Save' | 'Invest' | 'Pricing' | 'Journal';

const NAV_TABS: NavTab[] = ['Card', 'Save', 'Invest', 'Pricing', 'Journal'];

const MEMBER_AVATARS = [
  {
    src: '/src/assets/images/opay_member_1_1797963228007.jpg',
    alt: 'Opay member smiling in blue frame',
    ring: 'bg-[#2563eb]',
  },
  {
    src: '/src/assets/images/opay_member_2_1797963229304.jpg',
    alt: 'Opay member smiling in green frame',
    ring: 'bg-[#10b981]',
  },
  {
    src: '/src/assets/images/opay_member_3_1797963229929.jpg',
    alt: 'Opay member smiling in pink frame',
    ring: 'bg-[#ec4899]',
  },
];

export default function App() {
  const [heroMode, setHeroMode] = useState<HeroMode>('card');
  const [activeNav, setActiveNav] = useState<NavTab>('Card');
  const [accountOpen, setAccountOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: nx, y: ny });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setPointer({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (tab: NavTab) => {
    setActiveNav(tab);
    const id = tab.toLowerCase();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#013c34] text-white overflow-x-clip">
      {/* FIXED 3-ZONE TOP BAR MATCHING SCREENSHOT */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#01362f]/80 backdrop-blur-xl border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand pill */}
          <OpayLogoPill
            onClick={() => {
              setActiveNav('Card');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {/* Zone 2: Center translucent pill nav */}
          <nav
            aria-label="Primary"
            className="hidden md:flex opay-glass-pill items-center gap-1 rounded-full p-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeNav === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleNavClick(tab)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] ${
                    isActive
                      ? 'bg-white/14 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                      : 'text-white/75 hover:text-white hover:bg-white/6'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            className="opay-white-button rounded-full px-5 py-2 text-[13px] font-semibold cursor-pointer transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5]"
          >
            Open account
          </button>
        </div>
      </header>

      {/* HERO SHOWCASE STAGE (100svh viewport-locked editorial centerpiece) */}
      <main
        id="card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden select-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #0a9a86 0%, #037363 40%, #014b41 78%, #00352e 100%)',
        }}
      >
        {/* Clean editorial studio portrait backdrop */}
        {!heroImgFailed && (
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <img
              src="/src/assets/images/opay_hero_portrait_1797963228910.jpg"
              alt="Portrait of a confident woman in emerald glasses and satin gown cupping her hands upward"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[50%_20%] sm:object-[50%_18%] lg:scale-[1.03] lg:translate-y-[3%] transition-transform duration-700 ease-out"
            />
            {/* Seamless edge tint & subtle legibility vignette without muddying skin tones */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 82% at 50% 44%, transparent 38%, rgba(1, 61, 52, 0.56) 82%, rgba(0, 44, 38, 0.86) 100%)',
              }}
            />
            {/* Soft bottom fade to blend cleanly into next band */}
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  'linear-gradient(to top, rgba(1, 54, 47, 0.65) 0%, transparent 100%)',
              }}
            />
          </div>
        )}

        {/* Suspended string pendulums with OPay badges & Naira notes */}
        <HangingCharms parallaxX={pointer.x} parallaxY={pointer.y} mode={heroMode} />

        {/* Central Levitating Object Zone positioned directly above her cupped hands */}
        <div className="pointer-events-none absolute inset-x-0 top-[52%] sm:top-[53%] lg:top-[54%] -translate-y-1/2 z-20 flex items-center justify-center px-4">
          <div className={heroMode === 'card' ? 'block' : 'hidden'}>
            <GlassVerveCard
              tiltX={pointer.x}
              tiltY={pointer.y}
              active={heroMode === 'card'}
            />
          </div>
          <div className={heroMode === 'coin' ? 'block' : 'hidden'}>
            <FloatingCoins
              active={heroMode === 'coin'}
              tiltX={pointer.x}
              tiltY={pointer.y}
            />
          </div>
        </div>

        {/* Drop mode overlay cascade & tap-to-drop button */}
        {heroMode === 'drop' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pt-[22vh] pointer-events-none">
            <DropStage active={heroMode === 'drop'} />
          </div>
        )}

        {/* Foreground Typography Layer */}
        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-between pt-24 pb-7 sm:pb-9 pointer-events-none">
          {/* Middle split: Left display headline + Right concise subcopy & buttons */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 my-auto">
            {/* Left Headline */}
            <div className="lg:col-span-5 self-start lg:self-center lg:-mt-28 pt-2 lg:pt-0">
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-white text-[clamp(2.85rem,5.2vw,4.75rem)] drop-shadow-[0_4px_24px_rgba(0,26,22,0.35)] text-balance">
                Your money,
                <br />
                in good
                <br />
                hands.
              </h1>
            </div>

            {/* Center Spacer reserved for portrait & levitating card */}
            <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

            {/* Right Value Copy + Actions */}
            <div className="lg:col-span-3 self-end lg:self-center lg:-mt-24 flex flex-col items-start pointer-events-auto max-w-[300px] lg:ml-auto">
              <p className="text-[14px] sm:text-[15px] leading-[1.52] text-white/90 font-normal drop-shadow-[0_2px_10px_rgba(0,26,22,0.45)]">
                One account that takes the shape of your life: a glass card to spend, coins to save, and it all flows together.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setHowItWorksOpen(true)}
                  className="opay-glass-button rounded-full px-4 py-2 text-[13px] font-medium text-white cursor-pointer transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5]"
                >
                  How it works
                </button>
                <button
                  type="button"
                  onClick={() => setAccountOpen(true)}
                  className="opay-white-button rounded-full px-4.5 py-2 text-[13px] font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5]"
                >
                  Open an account
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Left Social Proof Avatars + Right Card / Coin / Drop Switcher */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-6 pointer-events-auto">
            {/* Social Proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {MEMBER_AVATARS.map((avatar) => (
                  <div
                    key={avatar.src}
                    className={`w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#02564a] shadow-lg ${avatar.ring}`}
                  >
                    <img
                      src={avatar.src}
                      alt={avatar.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="leading-tight">
                <div className="text-[13px] font-semibold text-white">
                  4.9 on the App Store
                </div>
                <div className="text-[12px] text-white/72 tabular-nums">
                  from 18,240 members
                </div>
              </div>
            </div>

            {/* Bottom-right Segmented Mode Switcher: Card | Coin | Drop */}
            <div
              role="tablist"
              aria-label="Showcase mode"
              className="opay-glass-pill inline-flex items-center gap-1 rounded-full p-1 self-end sm:self-auto"
            >
              {(
                [
                  { id: 'card' as HeroMode, label: 'Card' },
                  { id: 'coin' as HeroMode, label: 'Coin' },
                  { id: 'drop' as HeroMode, label: 'Drop' },
                ] as const
              ).map((item) => {
                const isActive = heroMode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setHeroMode(item.id)}
                    className={`px-5 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5] ${
                      isActive
                        ? 'bg-white text-[#043c34] shadow-[0_4px_14px_rgba(0,22,18,0.28)]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* BELOW-THE-FOLD EDITORIAL SECTIONS */}
      <SectionViews
        onOpenAccount={() => setAccountOpen(true)}
        onSelectHeroMode={(mode) => setHeroMode(mode)}
      />

      {/* INTERACTIVE MODALS */}
      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />
      <HowItWorksModal
        open={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
        onOpenAccount={() => setAccountOpen(true)}
      />
    </div>
  );
}
