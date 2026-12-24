import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Compass, Sparkles, Film, Palette } from 'lucide-react';

export default function HorizontalGallery() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  // Transform vertical scroll to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66.6%']);
  const activeSlide = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [1, 2, 3, 4]);

  const cards = [
    {
      id: "koenigsegg",
      number: "01",
      category: "Frontend Precision Layout",
      title: "Koenigsegg Mega Car Showcase",
      description: "High-precision automotive editorial design demonstrating responsive CSS Grid architectures, high-contrast typography, and zero layout thrash.",
      meta: "Automotive Editorial · Modern CSS",
      icon: Compass,
      tags: ["CSS Grid", "Typography", "Performance"]
    },
    {
      id: "virtual-showreel",
      number: "02",
      category: "Narrative & Creative Direction",
      title: "SOA Mega Fest Promotional Film",
      description: "Structured high-retention narrative scripts for ITER's official media body, translating complex campus themes into compelling visual pacing.",
      meta: "Virtual Showreel Media Club · Scriptwriting",
      icon: Film,
      tags: ["Narrative Data", "High-Retention Script", "Pacing"]
    },
    {
      id: "odisha-explorer",
      number: "03",
      category: "HackOdisha 5.0 Prototype",
      title: "Odisha Explorer Hub",
      description: "End-to-end digital gateway for cultural tourism featuring live weather API feeds, regional travel itineraries, and interactive Odia language vocabulary cards.",
      meta: "Civic Tourism Portal · REST APIs",
      icon: Sparkles,
      tags: ["Weather API", "Odia Flashcards", "Cultural UX"]
    },
    {
      id: "srishti-art",
      number: "04",
      category: "Digital Art & Sketching",
      title: "Srishti Visual Asset Collection",
      description: "Applying foundational UI/UX balance and visual hierarchy to digital character assets, graphic sketches, and student community branding.",
      meta: "Srishti Art Club · Digital Illustration",
      icon: Palette,
      tags: ["Digital Sketching", "Color Harmony", "UI Visuals"]
    }
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#F5EFE8] border-b border-[#EAE0D4]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen flex flex-col justify-between overflow-hidden py-12 px-6 max-w-7xl mx-auto">
        {/* Gallery Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D4] pb-4">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
              Visual &amp; Narrative Works ✦ Horizontal Exhibition
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#280F14] uppercase tracking-tight">
              Curated Creative Archive
            </h2>
          </div>
          <div className="font-mono text-xs text-[#66494E] hidden sm:block">
            <span>Scroll vertically to pan horizontally →</span>
          </div>
        </div>

        {/* Horizontal Moving Cards Track */}
        <div className="flex items-center flex-1 my-6 overflow-hidden">
          <motion.div style={{ x }} className="flex gap-8">
            {cards.map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  className="w-[85vw] sm:w-[500px] md:w-[600px] shrink-0 p-8 sm:p-10 bg-[#EAE0D4]/30 border border-[#280F14]/20 hover:border-[#7E2633] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#280F14]/10 pb-4 mb-6 text-xs font-mono">
                      <span className="text-[#7E2633] uppercase tracking-wider">
                        {card.category}
                      </span>
                      <span className="text-[#66494E]">
                        FIG. {card.number} / 04
                      </span>
                    </div>

                    <div className="p-4 bg-[#F5EFE8] border border-[#280F14]/10 mb-6 flex items-center justify-between">
                      <div className="p-2 border border-[#7E2633] text-[#7E2633]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[11px] text-[#66494E] uppercase tracking-wider">
                        {card.meta}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-[#280F14] mb-3">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#66494E] leading-relaxed mb-6">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#280F14]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {card.tags.map((t) => (
                        <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-[#EAE0D4] text-[#280F14]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-[#7E2633] uppercase tracking-wider">
                      Verified Portfolio Entry
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Gallery Footer Track Info */}
        <div className="pt-4 border-t border-[#EAE0D4] flex items-center justify-between text-xs font-mono text-[#66494E]">
          <span className="uppercase tracking-widest">
            Horizontal Scroller ✦ Tedy / Fey Flow
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7E2633]" />
            <span className="text-[#280F14]">4 Exhibition Cards</span>
          </div>
        </div>
      </div>
    </section>
  );
}
