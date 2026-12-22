import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { OpayMark } from './OpayLogo';

interface SectionViewsProps {
  onOpenAccount: () => void;
  onSelectHeroMode: (mode: 'card' | 'coin' | 'drop') => void;
}

const PRICING_ROWS = [
  { label: 'Account opening & maintenance', free: '₦0', plus: '₦0' },
  { label: 'Transfers to any Nigerian bank', free: 'First 30 free / mo', plus: 'Unlimited free' },
  { label: 'Glass Verve debit card', free: 'Free pickup', plus: 'Free doorstep delivery' },
  { label: 'Card maintenance fee', free: '₦0', plus: '₦0' },
  { label: 'OWealth daily savings rate', free: '15% p.a.', plus: '18% p.a. fixed vaults' },
  { label: 'Instant freeze & spending alerts', free: 'Included', plus: 'Included' },
];

const JOURNAL_ENTRIES = [
  {
    date: 'March 2026',
    topic: 'Product Notes',
    readTime: '4 min read',
    title: 'Why we frosted the new Verve card with Lagos skyline glass',
    excerpt:
      'Translucent polymer stock lets light pass through the bridge cables without sacrificing contactless durability at everyday POS counters.',
  },
  {
    date: 'February 2026',
    topic: 'Savings',
    readTime: '3 min read',
    title: 'How daily compounding turns small round-ups into rent money',
    excerpt:
      'Breaking down OWealth payouts across 18,240 active members who automate ₦500 daily transfers instead of waiting for month-end.',
  },
  {
    date: 'January 2026',
    topic: 'Security',
    readTime: '5 min read',
    title: 'Instant card freeze, biometric confirmation, and safer night transfers',
    excerpt:
      'A plain-language tour of the extra verification layers protecting every debit card and outbound transfer around the clock.',
  },
];

/**
 * Cohesive below-the-fold editorial sections corresponding to the top pill bar:
 * Save, Invest, Pricing, and Journal.
 */
export function SectionViews({ onOpenAccount, onSelectHeroMode }: SectionViewsProps) {
  const [monthlySave, setMonthlySave] = useState(50000);
  const annualProjected = Math.round(monthlySave * 12 * 1.08);
  const [billingTier, setBillingTier] = useState<'everyday' | 'target'>('everyday');
  const [selectedJournal, setSelectedJournal] = useState<number | null>(null);

  return (
    <div className="relative z-20 bg-[#01362f] text-white border-t border-white/10">
      {/* SAVE SECTION */}
      <section id="save" className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#5de8b5] tracking-tight">
              01. Automated Savings
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.08] text-balance">
              Spare change collects into real coins every day.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-white/75 max-w-[52ch]">
              Move idle cash into OWealth and earn interest credited every morning. Withdraw directly to your glass card whenever you need it—no lock-in penalties, no waiting periods.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/12 pt-6">
              <div>
                <div className="font-mono text-[26px] font-semibold tabular-nums text-white">15% p.a.</div>
                <div className="text-[12px] text-white/60 mt-0.5">OWealth daily rate</div>
              </div>
              <div className="w-px h-9 bg-white/12 hidden sm:block" />
              <div>
                <div className="font-mono text-[26px] font-semibold tabular-nums text-white">18% p.a.</div>
                <div className="text-[12px] text-white/60 mt-0.5">Fixed Target vaults</div>
              </div>
              <div className="w-px h-9 bg-white/12 hidden sm:block" />
              <div>
                <div className="font-mono text-[26px] font-semibold tabular-nums text-white">₦0</div>
                <div className="text-[12px] text-white/60 mt-0.5">Withdrawal fee</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectHeroMode('coin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-8 opay-glass-button rounded-full px-5 py-2.5 text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              Preview floating coins
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive savings projection surface */}
          <div className="lg:col-span-6">
            <div className="rounded-[24px] border border-white/14 bg-white/[0.04] p-7 md:p-9">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[14px] font-medium text-white/80">Monthly deposit</span>
                <span className="font-mono text-[22px] font-semibold text-[#5de8b5] tabular-nums">
                  ₦{monthlySave.toLocaleString()}
                </span>
              </div>

              <input
                type="range"
                min={10000}
                max={300000}
                step={5000}
                value={monthlySave}
                onChange={(e) => setMonthlySave(Number(e.target.value))}
                aria-label="Monthly savings deposit in Naira"
                className="mt-5 w-full accent-[#00c484] cursor-pointer"
              />
              <div className="mt-2 flex justify-between text-[11px] font-mono text-white/45 tabular-nums">
                <span>₦10,000</span>
                <span>₦150,000</span>
                <span>₦300,000</span>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[12px] text-white/60">Projected after 12 months</p>
                  <p className="mt-1 font-display text-[clamp(2rem,3vw,2.6rem)] font-bold tracking-tight tabular-nums text-white">
                    ₦{annualProjected.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-white/60">Interest earned</p>
                  <p className="mt-1 font-mono text-[16px] font-semibold text-[#5de8b5] tabular-nums">
                    +₦{(annualProjected - monthlySave * 12).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INVEST SECTION */}
      <section id="invest" className="border-t border-white/10 bg-[#012e28]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-[560px]">
              <p className="text-[13px] font-medium text-[#5de8b5] tracking-tight">
                02. Steady Growth
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-[-0.03em] leading-[1.08] text-balance">
                Put idle balances to work without watching charts all day.
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-white/8 border border-white/12 self-start">
              <button
                type="button"
                onClick={() => setBillingTier('everyday')}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  billingTier === 'everyday'
                    ? 'bg-white text-[#03362f]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Flexible Cash
              </button>
              <button
                type="button"
                onClick={() => setBillingTier('target')}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  billingTier === 'target'
                    ? 'bg-white text-[#03362f]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                Fixed Notes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 rounded-[24px] border border-white/14 bg-gradient-to-br from-[#064e42]/80 to-[#022a24] p-8 md:p-10 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="text-[13px] text-white/65">
                  {billingTier === 'everyday' ? 'Money Market · Daily liquidity' : 'Treasury Notes · 90 to 365 days'}
                </div>
                <h3 className="mt-3 font-display text-[26px] md:text-[30px] font-bold tracking-tight leading-tight max-w-[18ch]">
                  {billingTier === 'everyday'
                    ? 'Earn daily interest while keeping your card ready.'
                    : 'Lock in predictable returns from ₦10,000.'}
                </h3>
              </div>
              <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/12 pt-5">
                <span className="font-mono text-[32px] font-semibold tabular-nums text-[#5de8b5]">
                  {billingTier === 'everyday' ? '15.0%' : '18.5%'}
                  <span className="text-[14px] text-white/60 ml-1">p.a.</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="opay-white-button rounded-full px-5 py-2 text-[13px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  Start investing
                </button>
              </div>
            </div>

            <div className="md:col-span-5 rounded-[24px] border border-white/14 bg-white/[0.03] p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="text-[13px] text-white/65">Instant transfers · Card + Vault</div>
                <h3 className="mt-3 font-display text-[22px] font-bold tracking-tight leading-snug">
                  Everything moves across one balance with zero switching delays.
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">
                  Test live note drops straight from the hero stage to see how incoming transfers settle in real time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectHeroMode('drop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-8 self-start text-[13px] font-semibold text-[#5de8b5] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                Try Drop mode
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="border-t border-white/10 bg-[#01362f]">
        <div className="max-w-[1040px] mx-auto px-6 md:px-10 py-24 md:py-28">
          <p className="text-[13px] font-medium text-[#5de8b5] tracking-tight">
            03. Transparent Pricing
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] leading-[1.08] text-balance">
            No surprise monthly charges or hidden card fees.
          </h2>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/16 text-[13px] text-white/60">
                  <th className="py-4 pr-6 font-medium">Included feature</th>
                  <th className="py-4 px-4 font-semibold text-white whitespace-nowrap">Everyday (Free)</th>
                  <th className="py-4 pl-4 font-semibold text-[#5de8b5] whitespace-nowrap">Target Plus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[14px]">
                {PRICING_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 pr-6 text-white/85">{row.label}</td>
                    <td className="py-4 px-4 font-mono tabular-nums text-white/90 whitespace-nowrap">
                      {row.free}
                    </td>
                    <td className="py-4 pl-4 font-mono tabular-nums text-[#5de8b5] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        {row.plus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* JOURNAL SECTION */}
      <section id="journal" className="border-t border-white/10 bg-[#012b25]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-28">
          <p className="text-[13px] font-medium text-[#5de8b5] tracking-tight">
            04. Journal
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] leading-[1.08] text-balance">
            Notes on design, saving habits, and safer payments.
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ENTRIES.map((entry, idx) => (
              <article
                key={entry.title}
                onClick={() => setSelectedJournal(selectedJournal === idx ? null : idx)}
                className="group cursor-pointer flex flex-col justify-between border-t border-white/16 pt-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-[12px] text-white/55">
                    <span>{entry.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[19px] font-semibold leading-snug text-white group-hover:text-[#5de8b5] transition-colors">
                    {entry.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/68">
                    {entry.excerpt}
                  </p>
                </div>
                <span className="mt-5 text-[13px] font-medium text-white/80 group-hover:text-white inline-flex items-center gap-1">
                  {selectedJournal === idx ? 'Showing summary' : 'Read note'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="border-t border-white/10 bg-[#01221e]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white">
              <OpayMark className="w-5 h-5" ringColor="#ffffff" innerColor="#00b875" accentColor="#056456" />
            </span>
            <span className="font-display font-semibold text-[15px] text-white">Opay</span>
            <span className="text-white/40 text-[13px] ml-2">
              © 2026 OPay Digital Services. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13px] text-white/60">
            <a href="#card" className="hover:text-white transition-colors">Card</a>
            <a href="#save" className="hover:text-white transition-colors">Save</a>
            <a href="#invest" className="hover:text-white transition-colors">Invest</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#journal" className="hover:text-white transition-colors">Journal</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
