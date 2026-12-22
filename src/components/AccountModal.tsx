import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ShieldCheck, CreditCard, Coins, Send } from 'lucide-react';
import { OpayMark } from './OpayLogo';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [cardStyle, setCardStyle] = useState<'glass' | 'virtual' | 'emerald'>('glass');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const clean = contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
    const looksLikePhone = /^\+?[0-9\s-]{9,15}$/.test(clean);
    if (!looksLikeEmail && !looksLikePhone) {
      setError('Enter a valid email address or Nigerian mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f1b]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-account-title"
      onClick={resetAndClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-[460px] rounded-[24px] border border-white/16 bg-[#02332c]/95 text-white p-7 shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
                <OpayMark className="w-6 h-6" ringColor="#ffffff" innerColor="#00b875" accentColor="#056456" />
              </span>
              <span className="font-display font-semibold text-[15px] tracking-tight text-white">
                Opay
              </span>
            </div>

            <h2 id="open-account-title" className="font-display text-[26px] font-bold tracking-tight leading-tight">
              Open your free account
            </h2>
            <p className="mt-2 text-[14px] text-white/75 leading-relaxed">
              Get your instant virtual wallet and reserve your frosted glass Verve card in under two minutes.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="opay-name" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Full name
                </label>
                <input
                  id="opay-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className="w-full rounded-xl bg-white/8 border border-white/16 px-4 py-3 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#5de8b5] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="opay-contact" className="block text-[12px] font-medium text-white/80 mb-1.5">
                  Email or phone number
                </label>
                <input
                  id="opay-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="adaeze@example.com or +234 803 000 0000"
                  className="w-full rounded-xl bg-white/8 border border-white/16 px-4 py-3 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#5de8b5] transition-colors"
                />
              </div>

              <div>
                <span className="block text-[12px] font-medium text-white/80 mb-2">
                  Choose your launch card
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'glass' as const, label: 'Glass Verve', sub: 'Free delivery' },
                    { id: 'virtual' as const, label: 'Virtual', sub: 'Instant issue' },
                    { id: 'emerald' as const, label: 'Emerald', sub: '₦2,500 once' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCardStyle(option.id)}
                      className={`rounded-xl p-2.5 text-left border transition-all cursor-pointer ${
                        cardStyle === option.id
                          ? 'bg-white text-[#043b33] border-white shadow-md'
                          : 'bg-white/6 text-white border-white/14 hover:bg-white/12'
                      }`}
                    >
                      <div className="text-[12px] font-semibold leading-tight whitespace-nowrap">
                        {option.label}
                      </div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          cardStyle === option.id ? 'text-[#043b33]/70' : 'text-white/55'
                        }`}
                      >
                        {option.sub}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-[12px] font-medium text-[#fca5a5]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full opay-white-button rounded-full py-3.5 px-6 text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                Create account
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/55 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#5de8b5]" />
                NDIC insured deposits · CBN licensed payments
              </p>
            </form>
          </>
        ) : (
          <div className="py-5 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#00b875]/20 border border-[#5de8b5]/50 flex items-center justify-center mb-4">
              <Check className="w-7 h-7 text-[#5de8b5]" />
            </div>
            <h2 className="font-display text-[24px] font-bold tracking-tight">
              Welcome aboard, {fullName.split(' ')[0]}
            </h2>
            <p className="mt-2.5 text-[14px] text-white/75 leading-relaxed max-w-[34ch] mx-auto">
              We sent your verification link to <span className="text-white font-medium">{contact}</span> and reserved your{' '}
              <span className="text-[#5de8b5] font-medium">
                {cardStyle === 'glass' ? 'Glass Verve' : cardStyle === 'virtual' ? 'Virtual' : 'Emerald'}
              </span>{' '}
              card.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 opay-white-button rounded-full py-3 px-7 text-[13px] font-semibold cursor-pointer"
            >
              Back to Opay
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface HowItWorksModalProps {
  open: boolean;
  onClose: () => void;
  onOpenAccount: () => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Spend with a glass card',
    body: 'Request your frosted Verve debit card in the app or pick one up at any OPay agent near you. Zero monthly maintenance fees across ATMs, POS, and online checkouts.',
    icon: CreditCard,
  },
  {
    num: '02',
    title: 'Save automatically in coins',
    body: 'Every transfer can round spare change straight into OWealth earning 15% p.a., paid daily with instant withdrawal whenever life calls for it.',
    icon: Coins,
  },
  {
    num: '03',
    title: 'Drop money in seconds',
    body: 'Send Naira to any bank or phone number with zero delays, real-time receipts, and instant card-freeze controls if you ever misplace your wallet.',
    icon: Send,
  },
];

export function HowItWorksModal({ open, onClose, onOpenAccount }: HowItWorksModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001f1b]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-it-works-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-[540px] rounded-[24px] border border-white/16 bg-[#02332c]/95 text-white p-7 shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 id="how-it-works-title" className="font-display text-[26px] font-bold tracking-tight">
          How Opay works
        </h2>
        <p className="mt-1.5 text-[14px] text-white/75">
          One account connecting everyday spending, daily-yield savings, and instant drops.
        </p>

        <div className="mt-6 divide-y divide-white/10">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#5de8b5]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-white">
                    {step.num}. {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/72">
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="opay-glass-button rounded-full px-5 py-2.5 text-[13px] font-medium cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="opay-white-button rounded-full px-6 py-2.5 text-[13px] font-semibold cursor-pointer"
          >
            Open an account
          </button>
        </div>
      </div>
    </div>
  );
}
