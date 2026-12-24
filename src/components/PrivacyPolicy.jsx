import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#F5EFE8] text-[#280F14] py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7E2633] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>
        </div>

        {/* Header */}
        <div className="border-b border-[#EAE0D4] pb-6 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
            Legal Information ✦ Updated November 2026
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#280F14] font-normal uppercase">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[#66494E]">
            Domain: rajshreebalsamant.com · Identity: Rajshree Balsamant
          </p>
        </div>

        {/* Policy Body */}
        <div className="space-y-8 font-sans text-sm text-[#280F14] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              01 / Core Privacy Principle
            </h2>
            <p className="text-[#66494E]">
              This portfolio is an academic and professional showcase, not a commercial tracking platform. It does not sell, rent, monetize, or trade visitor data. There are zero cross-site advertising pixels, zero third-party behavioral trackers, and zero invasive telemetry scripts embedded in this codebase.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              02 / Direct Communications &amp; Inquiry Data
            </h2>
            <p className="text-[#66494E]">
              When you submit a message through the direct contact channel or copy my email address, any personal details you share (including your name, email address, and project brief) are used solely to review and respond to your professional or engineering inquiry. Your contact information is never shared with third parties or added to marketing newsletters.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              03 / External Credential &amp; Social Links
            </h2>
            <p className="text-[#66494E]">
              This site references external verification platforms (such as IBM SkillsBuild / Credly, Forage for Deloitte simulations, and LinkedIn). Following external links directs you to third-party domains whose independent privacy policies and data collection terms govern your interaction.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              04 / Cookies &amp; Local Storage
            </h2>
            <p className="text-[#66494E]">
              This site does not utilize advertising or tracking cookies. Ephemeral client-side session states (such as active case study drawer toggles and toast notifications) run entirely in your local browser memory and are discarded upon navigating away.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              05 / Inquiries &amp; Data Rectification
            </h2>
            <p className="text-[#66494E]">
              For privacy-related questions or requests to delete any direct communications sent to me, you may contact me directly at <strong className="text-[#280F14]">rajshreebalsamant@gmail.com</strong>.
            </p>
          </section>
        </div>

        {/* Footer Link */}
        <div className="pt-8 border-t border-[#EAE0D4] flex items-center justify-between text-xs font-mono text-[#66494E]">
          <span>© 2026 Rajshree Balsamant</span>
          <Link to="/" className="text-[#7E2633] hover:underline uppercase tracking-wider">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
