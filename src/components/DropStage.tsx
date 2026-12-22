import React, { useEffect, useState, useCallback } from 'react';
import { NairaNote } from './HangingCharms';
import { OpayMark } from './OpayLogo';

interface DropItem {
  id: number;
  kind: 'note' | 'coin';
  denom: '200' | '500' | '1000';
  leftPct: number;
  durationSec: number;
  delaySec: number;
  rotStart: number;
  rotEnd: number;
  driftX: number;
  scale: number;
}

interface DropStageProps {
  active: boolean;
  onBurstCountChange?: (total: number) => void;
}

const SEED_ITEMS: DropItem[] = [
  { id: 1, kind: 'note', denom: '1000', leftPct: 38, durationSec: 4.8, delaySec: 0, rotStart: -18, rotEnd: 24, driftX: 28, scale: 0.95 },
  { id: 2, kind: 'coin', denom: '500', leftPct: 48, durationSec: 4.2, delaySec: 0.7, rotStart: 12, rotEnd: -20, driftX: 6, scale: 0.9 },
  { id: 3, kind: 'note', denom: '500', leftPct: 57, durationSec: 5.1, delaySec: 1.2, rotStart: 22, rotEnd: -16, driftX: -24, scale: 1 },
  { id: 4, kind: 'coin', denom: '200', leftPct: 44, durationSec: 4.5, delaySec: 1.9, rotStart: -10, rotEnd: 28, driftX: 18, scale: 0.85 },
  { id: 5, kind: 'note', denom: '200', leftPct: 53, durationSec: 4.9, delaySec: 2.5, rotStart: -26, rotEnd: 18, driftX: -12, scale: 0.92 },
  { id: 6, kind: 'coin', denom: '1000', leftPct: 62, durationSec: 4.4, delaySec: 3.1, rotStart: 15, rotEnd: -28, driftX: -36, scale: 0.95 },
];

/**
 * Interactive Drop mode: cascading Naira notes and gleaming OPay coins
 * falling gently into the model's cupped hands, with tap-to-drop bursts.
 */
export function DropStage({ active, onBurstCountChange }: DropStageProps) {
  const [burstItems, setBurstItems] = useState<DropItem[]>([]);
  const [totalDropped, setTotalDropped] = useState(0);

  const triggerDrop = useCallback(() => {
    const baseId = Date.now() + Math.floor(Math.random() * 1000);
    const denoms: Array<'200' | '500' | '1000'> = ['200', '500', '1000'];
    const fresh: DropItem[] = Array.from({ length: 5 }, (_, idx) => ({
      id: baseId + idx,
      kind: idx % 2 === 0 ? 'note' : 'coin',
      denom: denoms[Math.floor(Math.random() * denoms.length)],
      leftPct: 36 + Math.random() * 28,
      durationSec: 2.6 + Math.random() * 1.1,
      delaySec: idx * 0.08,
      rotStart: -30 + Math.random() * 60,
      rotEnd: -45 + Math.random() * 90,
      driftX: -24 + Math.random() * 48,
      scale: 0.88 + Math.random() * 0.22,
    }));

    setBurstItems((prev) => [...prev.slice(-15), ...fresh]);
    setTotalDropped((prev) => {
      const next = prev + 1000;
      onBurstCountChange?.(next);
      return next;
    });
  }, [onBurstCountChange]);

  useEffect(() => {
    if (!active) {
      setBurstItems([]);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full pointer-events-none">
      {/* Continuous gentle cascade layer positioned above center hands */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[15]">
        {SEED_ITEMS.map((item) => (
          <div
            key={item.id}
            className="absolute top-0"
            style={{
              left: `${item.leftPct}%`,
              animation: `opay-drop-fall ${item.durationSec}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${item.delaySec}s infinite`,
              ['--rot-start' as string]: `${item.rotStart}deg`,
              ['--rot-end' as string]: `${item.rotEnd}deg`,
              ['--drift-x' as string]: `${item.driftX}px`,
              ['--drop-end' as string]: '62vh',
            }}
          >
            {item.kind === 'note' ? (
              <div style={{ transform: `scale(${item.scale})` }}>
                <NairaNote denom={item.denom} />
              </div>
            ) : (
              <div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#fef08a] via-[#eab308] to-[#a16207] border-2 border-[#fef9c3]/80 shadow-xl flex items-center justify-center"
                style={{ transform: `scale(${item.scale})` }}
              >
                <OpayMark className="w-5 h-5" ringColor="#422006" innerColor="#ffffff" accentColor="#eab308" />
              </div>
            )}
          </div>
        ))}

        {/* User-triggered extra bursts */}
        {burstItems.map((item) => (
          <div
            key={item.id}
            className="absolute top-[6vh]"
            style={{
              left: `${item.leftPct}%`,
              animation: `opay-drop-fall ${item.durationSec}s cubic-bezier(0.22, 1, 0.36, 1) ${item.delaySec}s forwards`,
              ['--rot-start' as string]: `${item.rotStart}deg`,
              ['--rot-end' as string]: `${item.rotEnd}deg`,
              ['--drift-x' as string]: `${item.driftX}px`,
              ['--drop-end' as string]: '56vh',
            }}
          >
            {item.kind === 'note' ? (
              <div style={{ transform: `scale(${item.scale})` }}>
                <NairaNote denom={item.denom} />
              </div>
            ) : (
              <div
                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#a7f3d0] via-[#10b981] to-[#065f46] border-2 border-white/80 shadow-xl flex items-center justify-center"
                style={{ transform: `scale(${item.scale})` }}
              >
                <OpayMark className="w-5 h-5" ringColor="#064e3b" innerColor="#ffffff" accentColor="#00b875" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Centered interactive drop button right above her palms */}
      <div className="pointer-events-auto flex flex-col items-center">
        <button
          type="button"
          onClick={triggerDrop}
          className="opay-white-button rounded-full px-6 py-2.5 text-[13px] font-semibold tracking-tight cursor-pointer transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5de8b5]"
        >
          Send instant drop
        </button>
        <p className="mt-2.5 font-mono text-[11px] text-white/80 tabular-nums bg-[#01342c]/60 backdrop-blur-md border border-white/15 rounded-full px-3 py-0.5">
          {totalDropped > 0
            ? `₦${totalDropped.toLocaleString()} dropped into vault`
            : 'Tap to drop ₦1,000 straight into your hands'}
        </p>
      </div>
    </div>
  );
}
