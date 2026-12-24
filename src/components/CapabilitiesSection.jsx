import React, { useState } from 'react';
import { Award, Code2, Layout, Database, PenTool, CheckCircle, ExternalLink } from 'lucide-react';
import { credentialsData } from '../data/credentialsData';

export default function CapabilitiesSection() {
  const [activeCred, setActiveCred] = useState(null);

  const getIconForDiscipline = (index) => {
    switch (index) {
      case "01": return Code2;
      case "02": return Layout;
      case "03": return Database;
      case "04": return PenTool;
      default: return Code2;
    }
  };

  return (
    <section id="disciplines" className="py-24 bg-[#F5EFE8] border-b border-[#EAE0D4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D4] pb-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
            Chapter 04 ✦ Disciplines &amp; Credentials
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#66494E]">
            Proven Competencies
          </span>
        </div>

        {/* Two-Column Editorial Spread (Directly Reflecting Reference Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Left Column: WHAT I DO */}
          <div className="lg:col-span-6 space-y-8">
            <div className="border-b border-[#EAE0D4] pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633] block mb-1">
                Capability Matrix
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#280F14] uppercase tracking-tight">
                What I Do
              </h2>
            </div>

            <div className="space-y-6">
              {credentialsData.disciplines.map((item) => {
                const IconComponent = getIconForDiscipline(item.number);
                return (
                  <div
                    key={item.number}
                    className="p-6 bg-[#F5EFE8] border border-[#EAE0D4] hover:border-[#7E2633] transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2 border border-[#7E2633]/30 text-[#7E2633] bg-[#EAE0D4]/30 mt-1">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-serif text-xl text-[#280F14]">
                            {item.title}
                          </h3>
                          <span className="font-mono text-xs text-[#7E2633]">
                            {item.number}
                          </span>
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-[#66494E] leading-relaxed">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[10px] font-mono px-2 py-0.5 bg-[#EAE0D4] text-[#280F14]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: VERIFIED CREDENTIALS */}
          <div className="lg:col-span-6 space-y-8">
            <div className="border-b border-[#EAE0D4] pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633] block mb-1">
                Verified Simulations &amp; Milestones
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#280F14] uppercase tracking-tight">
                Credentials &amp; Recognition
              </h2>
            </div>

            <div className="space-y-4">
              {credentialsData.credentials.map((cred) => (
                <div
                  key={cred.id}
                  className="p-5 bg-[#F5EFE8] border border-[#EAE0D4] hover:border-[#280F14] transition-colors relative"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {/* Laurel Emblem SVG */}
                        <svg className="w-4 h-4 text-[#7E2633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M12 21c-4.5 0-8-3.5-8-8 0-3 1.5-5.5 4-7" />
                          <path d="M12 21c4.5 0 8-3.5 8-8 0-3-1.5-5.5-4-7" />
                          <path d="M9 10l3-3 3 3" />
                        </svg>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#7E2633]">
                          {cred.issuer}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg text-[#280F14] font-medium">
                        {cred.title}
                      </h3>
                      <div className="font-mono text-xs text-[#66494E]">
                        Verification: <span className="text-[#280F14] font-medium">{cred.verificationCode}</span> · {cred.date}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {cred.skills.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-mono px-2 py-0.5 bg-[#EAE0D4] text-[#280F14]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Wordmark Ecosystem Strip */}
        <div className="pt-12 border-t border-[#EAE0D4] text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#66494E] mb-6">
            ✦ Community &amp; Engineering Affiliations ✦
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-serif uppercase tracking-widest text-[#280F14]/80">
            {credentialsData.ecosystem.map((org) => (
              <span key={org} className="border-b border-transparent hover:border-[#7E2633] transition-colors pb-1">
                {org}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
