import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Globe, GraduationCap } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef(null);

  // Scroll animations for dramatic immersive entry
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const imageBlur = useTransform(scrollYProgress, [0, 0.85], ['blur(0px)', 'blur(16px)']);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      ref={heroRef}
      id="hook"
      className="relative min-h-[95vh] flex items-center bg-[#F5EFE8] pt-12 pb-20 border-b border-[#EAE0D4] overflow-hidden"
    >
      {/* Editorial Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full px-6 grid grid-cols-4 md:grid-cols-12 gap-6">
          <div className="border-r border-[#EAE0D4]/40 h-full col-span-1 hidden md:block" />
          <div className="border-r border-[#EAE0D4]/40 h-full col-span-2 hidden md:block" />
          <div className="border-r border-[#EAE0D4]/40 h-full col-span-3 hidden md:block" />
          <div className="border-r border-[#EAE0D4]/40 h-full col-span-3 hidden md:block" />
          <div className="border-r border-[#EAE0D4]/40 h-full col-span-3 hidden md:block" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        {/* Top Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between text-[11px] font-mono tracking-widest text-[#66494E] uppercase border-b border-[#EAE0D4] pb-4 mb-10">
          <span>CREATIVE PORTFOLIO ✦ 2026</span>
          <span className="hidden sm:inline">ENGINEERING SYSTEMS · DESIGNING INTERFACES</span>
          <span>EST. NOVEMBER 20, 2006</span>
        </div>

        {/* Masthead Headline */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="text-center md:text-left mb-8">
          <h1 className="font-serif text-6xl sm:text-7xl md:text-9xl tracking-tight text-[#280F14] leading-[0.9] font-normal uppercase select-none">
            Portf<span className="italic font-light text-[#7E2633]">o</span>lio
          </h1>
          <p className="font-mono text-xs sm:text-sm tracking-[0.25em] text-[#66494E] uppercase mt-3">
            Creative Developer &amp; UI/UX Builder
          </p>
        </motion.div>

        {/* Two-Column Editorial Hero Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative Column */}
          <motion.div style={{ y: contentY, opacity: contentOpacity }} className="lg:col-span-7 space-y-6">
            <div className="border-l-2 border-[#7E2633] pl-6 py-2">
              <p className="font-serif text-2xl sm:text-3xl text-[#280F14] leading-snug italic font-normal">
                "I turn messy, complex problems into intuitive digital experiences: bridging clean engineering with human-centered design."
              </p>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#66494E] leading-relaxed max-w-xl">
              Second-year Computer Science undergraduate at <strong className="text-[#280F14] font-medium">ITER, Siksha 'O' Anusandhan</strong> (GPA: 7.68 / 10.0). Operating at the precise seam where deterministic code architecture meets high-retention visual communication.
            </p>

            {/* Handwritten Signature Stamp */}
            <div className="pt-2 pb-1">
              <span className="font-script text-4xl sm:text-5xl text-[#7E2633] select-none block">
                Rajshree Balsamant
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#66494E]">
                Based in Bhubaneswar, Odisha
              </span>
            </div>

            {/* Factual Academic & Language Indicators */}
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EAE0D4]/60 border border-[#EAE0D4] text-[#280F14]">
                <GraduationCap className="w-3.5 h-3.5 text-[#7E2633]" />
                <span>B.Tech CSE (2024 – 2028)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EAE0D4]/60 border border-[#EAE0D4] text-[#280F14]">
                <Globe className="w-3.5 h-3.5 text-[#7E2633]" />
                <span>Languages: English · Hindi · Odia</span>
              </div>
            </div>

            {/* Square-Cornered Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#proof"
                className="px-6 py-3.5 bg-[#280F14] text-[#F5EFE8] font-mono text-xs uppercase tracking-wider hover:bg-[#7E2633] transition-colors border border-[#280F14]"
              >
                Examine Case Studies →
              </a>
              <a
                href="#connect"
                className="px-6 py-3.5 bg-transparent text-[#280F14] font-mono text-xs uppercase tracking-wider hover:bg-[#EAE0D4] transition-colors border border-[#280F14]"
              >
                Direct Inquiry
              </a>
            </div>
          </motion.div>

          {/* Right Visual Frame: Semicircular Architectural Arch with Scroll-Linked Scale, Blur & Fade */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            {/* Rotating Editorial Circular Seal */}
            <motion.div
              style={{ rotate: sealRotate }}
              className="absolute -top-6 -left-6 z-20 w-24 h-24 pointer-events-none select-none hidden sm:block"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#7E2633]">
                <path
                  id="sealCirclePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="font-mono text-[9px] uppercase tracking-[0.2em] fill-current">
                  <textPath href="#sealCirclePath" startOffset="0%">
                    ✦ RAJSHREE BALSAMANT ✦ 2026 ✦ ITER-SOA ✦
                  </textPath>
                </text>
              </svg>
            </motion.div>

            <motion.div
              style={{
                scale: imageScale,
                filter: imageBlur,
                opacity: imageOpacity,
                y: imageY
              }}
              className="relative w-72 sm:w-80 md:w-96 origin-center"
            >
              {/* Outer Editorial Framing Border */}
              <div className="p-3 bg-[#EAE0D4]/40 border border-[#C79A7E]/50">
                {/* Semicircular Arch Mask */}
                <div className="relative aspect-[3/4] bg-[#2B0E13] rounded-t-full overflow-hidden border border-[#C79A7E]/40 flex flex-col justify-end">
                  {/* Portrait or Fallback Monogram */}
                  {!imgError ? (
                    <img
                      src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                      alt="Rajshree Balsamant"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#2B0E13] to-[#1B070B]">
                      <div className="w-20 h-20 border border-[#C79A7E] flex items-center justify-center mb-4">
                        <span className="font-serif text-3xl text-[#F5EFE8]">RB</span>
                      </div>
                      <span className="font-serif text-lg tracking-widest text-[#F5EFE8] uppercase">
                        Rajshree Balsamant
                      </span>
                      <span className="font-mono text-[10px] tracking-widest text-[#C79A7E] uppercase mt-1">
                        ITER-SOA · 2024–2028
                      </span>
                    </div>
                  )}

                  {/* Arch Overlay Plate */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1B070B] via-[#1B070B]/80 to-transparent p-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#C79A7E]">
                      ✦ Engineering · Design · Narrative ✦
                    </span>
                  </div>
                </div>
              </div>

              {/* Architectural Caption Tag */}
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-[#66494E] uppercase tracking-wider">
                <span>Fig. 01 — Identity Arch</span>
                <span>Scroll down to zoom &amp; blur</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section Jump Arrow */}
        <div className="mt-16 pt-6 border-t border-[#EAE0D4] flex items-center justify-between text-xs font-mono text-[#66494E]">
          <span className="uppercase tracking-widest">Chapter 01 of 06</span>
          <a
            href="#philosophy"
            className="inline-flex items-center gap-1.5 hover:text-[#7E2633] transition-colors uppercase tracking-wider"
          >
            <span>Scroll to Philosophy</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
