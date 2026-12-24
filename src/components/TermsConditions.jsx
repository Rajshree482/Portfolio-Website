import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';

export default function TermsConditions() {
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
            Terms &amp; Conditions
          </h1>
          <p className="font-mono text-xs text-[#66494E]">
            Domain: rajshreebalsamant.com · Author: Rajshree Balsamant
          </p>
        </div>

        {/* Terms Body */}
        <div className="space-y-8 font-sans text-sm text-[#280F14] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              01 / Intellectual Property &amp; Original Works
            </h2>
            <p className="text-[#66494E]">
              All original visual assets, interface designs, case study narratives, script excerpts, and front-end architectures displayed on this website are the intellectual property of Rajshree Balsamant unless otherwise cited (such as collaborative team contributions for TempMent, SIH 2026, Dev Notes, and corporate trademarks belonging to their respective holders).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              02 / Academic &amp; Project Disclosures
            </h2>
            <p className="text-[#66494E]">
              Every metric, project description, timeline milestone, and simulation code presented on this website is factual and verifiable through accredited institutional transcripts, hackathon repositories, and simulation verification codes. Collaborative projects explicitly state team members and individual ownership boundaries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              03 / Permissible Use
            </h2>
            <p className="text-[#66494E]">
              Visitors, hiring managers, and academic evaluators are granted permission to view and reference the contents of this site for employment, evaluation, and research purposes. Reproducing, scraping, or misrepresenting these project designs or narrative works as third-party commercial templates without explicit written authorization is prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#280F14] border-b border-[#EAE0D4] pb-2">
              04 / Disclaimer of Warranties &amp; Governing Law
            </h2>
            <p className="text-[#66494E]">
              This site is provided "as is" for informational and professional evaluation purposes. While all efforts are made to ensure uptime and accuracy, no express warranty is made regarding uninterrupted technical availability. Any disputes arising from the use of this website shall be governed by the laws of Odisha, India.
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
