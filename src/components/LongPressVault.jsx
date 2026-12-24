import React, { useEffect, useRef, useState } from 'react';
import { press } from 'motion';
import { Lock, Unlock, ShieldAlert, Check, X, FileText, ArrowRight } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function LongPressVault({ onShowToast }) {
  const buttonRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const holdIntervalRef = useRef(null);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    let cleanup;
    try {
      cleanup = press(
        el,
        () => {
          setIsHolding(true);
          return {
            onActive: () => {
              setIsUnlocked(true);
              setShowModal(true);
              setProgress(1);
              setIsHolding(false);
              if (onShowToast) {
                onShowToast("Access granted: Verified Executive Dossier & Credentials Vault unlocked.");
              }
            },
            onComplete: () => {
              setIsHolding(false);
              setProgress((p) => (p >= 1 ? 1 : 0));
            }
          };
        },
        {
          hold: 1.2,
          onHold: (p) => {
            setProgress(p);
          }
        }
      );
    } catch (err) {
      console.warn("Motion press initialization note:", err);
    }

    return () => {
      if (typeof cleanup === 'function') cleanup();
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, [onShowToast]);

  // Robust pointer fallback for maximum cross-browser compatibility
  const handlePointerDown = () => {
    if (isUnlocked) {
      setShowModal(true);
      return;
    }
    setIsHolding(true);
    const startTime = Date.now();
    const duration = 1200; // 1.2 seconds

    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    holdIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(1, elapsed / duration);
      setProgress(currentProgress);

      if (currentProgress >= 1) {
        clearInterval(holdIntervalRef.current);
        setIsUnlocked(true);
        setShowModal(true);
        setIsHolding(false);
        if (onShowToast) {
          onShowToast("Access granted: Verified Executive Dossier & Credentials Vault unlocked.");
        }
      }
    }, 16);
  };

  const handlePointerUp = () => {
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setIsHolding(false);
    setProgress((p) => (p >= 1 ? 1 : 0));
  };

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <>
      {/* Interactive Long-Press Trigger Banner */}
      <div className="my-12 p-8 bg-[#1B070B] border border-[#C79A7E]/50 text-[#F5EFE8] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 text-center md:text-left z-10">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-[#C79A7E] uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4 text-[#C79A7E]" />
            <span>Interactive Verification Lock</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#F5EFE8]">
            Confidential Academic &amp; Simulation Dossier
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#CEBBB1] max-w-xl">
            Press and hold the biometric dial for 1.2 seconds to charge the ring and unlock the executive verification vault with raw simulation codes and academic records.
          </p>
        </div>

        {/* The Long-Press Dial Button */}
        <div className="flex flex-col items-center gap-2 z-10 shrink-0">
          <div className="relative flex items-center justify-center">
            {/* SVG Circular Progress Ring */}
            <svg className="w-20 h-20 -rotate-90 pointer-events-none" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r={radius}
                className="text-[#2B0E13] stroke-current"
                strokeWidth="3"
                fill="none"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                className="text-[#C79A7E] stroke-current transition-all duration-75"
                strokeWidth="3"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Interactive Press Target */}
            <button
              ref={buttonRef}
              type="button"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`absolute w-14 h-14 rounded-full flex items-center justify-center transition-all select-none cursor-pointer ${
                isUnlocked
                  ? 'bg-[#C79A7E] text-[#1B070B] shadow-lg shadow-[#C79A7E]/20'
                  : isHolding
                  ? 'bg-[#7E2633] text-[#F5EFE8] scale-95'
                  : 'bg-[#2B0E13] text-[#C79A7E] hover:border hover:border-[#C79A7E]'
              }`}
              aria-label="Hold to unlock credentials dossier"
            >
              {isUnlocked ? (
                <Unlock className="w-5 h-5 animate-bounce" />
              ) : (
                <Lock className={`w-5 h-5 ${isHolding ? 'scale-110' : ''}`} />
              )}
            </button>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-widest text-[#C79A7E]">
            {isUnlocked ? "Unlocked (Click to View)" : isHolding ? `Charging ${Math.round(progress * 100)}%` : "Hold 1.2s to Unlock"}
          </span>
        </div>
      </div>

      {/* Unlocked Executive Vault Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#1B070B] text-[#F5EFE8] border border-[#C79A7E] p-8 sm:p-10 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#C79A7E]/30 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
                  Vault Decrypted ✦ Verified Dossier
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 border border-[#C79A7E]/40 text-[#CEBBB1] hover:text-[#F5EFE8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-3xl text-[#F5EFE8]">
                Rajshree Balsamant — Executive Academic &amp; Credential Ledger
              </h4>
              <p className="font-sans text-xs text-[#CEBBB1] leading-relaxed">
                Officially matriculated undergraduate engineer at ITER-SOA. All items below are verified by external verification hashes and institutional records.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-2">
                <div className="p-3 bg-[#2B0E13] border border-[#C79A7E]/30">
                  <span className="text-[#C79A7E] block text-[10px] uppercase">Undergraduate CGPA</span>
                  <span className="text-[#F5EFE8] text-base font-medium">7.68 / 10.0</span>
                  <span className="text-[#CEBBB1] block text-[10px] mt-0.5">2nd Year B.Tech CSE (2024–2028)</span>
                </div>
                <div className="p-3 bg-[#2B0E13] border border-[#C79A7E]/30">
                  <span className="text-[#C79A7E] block text-[10px] uppercase">Institutional Reg</span>
                  <span className="text-[#F5EFE8] text-base font-medium">ITER — SOA University</span>
                  <span className="text-[#CEBBB1] block text-[10px] mt-0.5">Bhubaneswar, Odisha</span>
                </div>
              </div>

              {/* Simulation Ledger */}
              <div className="space-y-2 pt-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#C79A7E] block">
                  Verified Simulation Codes:
                </span>
                <div className="space-y-1.5 font-mono text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-[#2B0E13]/80 border border-[#C79A7E]/20">
                    <span className="text-[#F5EFE8]">Deloitte Technology Simulation</span>
                    <code className="text-[#C79A7E]">McRhMCC9rM6jp87ug</code>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-[#2B0E13]/80 border border-[#C79A7E]/20">
                    <span className="text-[#F5EFE8]">Deloitte Data Analytics Simulation</span>
                    <code className="text-[#C79A7E]">gxatQmxYK5X7ig6v6</code>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-[#2B0E13]/80 border border-[#C79A7E]/20">
                    <span className="text-[#F5EFE8]">IBM SkillsBuild AI Certificate</span>
                    <code className="text-[#C79A7E]">Credly: 9bf61e2d-7e3a</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C79A7E]/30 flex items-center justify-between">
              <a
                href={profileData.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C79A7E] hover:underline uppercase tracking-wider"
              >
                <span>Verify on LinkedIn</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-2 bg-[#C79A7E] text-[#1B070B] font-mono text-xs uppercase tracking-wider hover:bg-[#F5EFE8]"
              >
                Close Vault
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
