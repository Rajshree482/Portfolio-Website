import React, { useState } from 'react';
import { Calendar, ChevronRight, Check } from 'lucide-react';
import { timelineData } from '../data/timelineData';

export default function ExperienceTimeline() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = timelineData[selectedIdx];

  return (
    <section id="journey" className="py-24 bg-[#F5EFE8] border-b border-[#EAE0D4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D4] pb-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
            Chapter 05 ✦ The Journey
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#66494E]">
            Chronological Evolution (2019 – 2026)
          </span>
        </div>

        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#280F14] font-normal uppercase tracking-tight">
            Academic &amp; Professional Milestones
          </h2>
          <p className="font-sans text-sm text-[#66494E] mt-2">
            Select a career chapter to examine specific engineering responsibilities, leadership actions, and acquired technical proficiencies.
          </p>
        </div>

        {/* Interactive Scrubbable Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Period Selector Index */}
          <div className="lg:col-span-5 space-y-2">
            {timelineData.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={item.period}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-5 transition-all border ${
                    isSelected
                      ? 'bg-[#EAE0D4]/80 border-[#7E2633] shadow-sm'
                      : 'bg-[#F5EFE8] border-[#EAE0D4] hover:border-[#C79A7E]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
                      {item.period}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-90 text-[#7E2633]' : 'text-[#66494E]'}`} />
                  </div>
                  <h3 className="font-serif text-lg text-[#280F14] mt-1 font-medium">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#66494E] mt-0.5">
                    {item.organization}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Chapter Dossier */}
          <div className="lg:col-span-7 p-8 bg-[#F5EFE8] border border-[#280F14] shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between border-b border-[#EAE0D4] pb-4 gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633] px-2.5 py-1 bg-[#EAE0D4]">
                {current.period}
              </span>
              <span className="font-mono text-xs text-[#66494E]">
                {current.role}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#280F14] mb-1">
                {current.title}
              </h3>
              <p className="font-mono text-xs text-[#7E2633] uppercase tracking-wider">
                {current.organization}
              </p>
            </div>

            {/* Highlights List */}
            <div className="space-y-3 pt-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#66494E] block">
                Key Accomplishments &amp; Protocols:
              </span>
              {current.highlights.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#7E2633] mt-0.5">✦</span>
                  <p className="font-sans text-sm text-[#280F14] leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Competency Badges */}
            <div className="pt-4 border-t border-[#EAE0D4]">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#66494E] block mb-2">
                Core Competencies Demonstrated:
              </span>
              <div className="flex flex-wrap gap-2">
                {current.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-3 py-1 bg-[#EAE0D4] border border-[#EAE0D4] text-[#280F14]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
