import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  BackgroundElements,
  MarketingFooter,
  MarketingHeader,
} from "@/components/MarketingChrome";
import { HeroAuthActions } from "@/components/LandingAuthControls";

/**
 * Reusable server-rendered SEO landing page layout for targeted tool pages.
 */
export default function SeoLandingTemplate({
  badge,
  headline,
  headlineAccent,
  subheadline,
  primaryCtaLabel = "Try for Free",
  capabilities,
  useCasesTitle,
  useCases,
  faqs,
  relatedPages,
  structuredData,
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#050505] text-zinc-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BackgroundElements />
      <MarketingHeader />

      <main className="relative z-10 flex-1 px-6 pt-16 pb-24 lg:py-24 max-w-7xl mx-auto w-full">
        {/* Hero */}
        <section className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-emerald-300 uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {badge}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-400 mb-6">
            {headline}{" "}
            <span className="bg-gradient-to-r from-emerald-200 via-white to-cyan-200 bg-clip-text text-transparent">
              {headlineAccent}
            </span>
          </h1>

          <p className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-zinc-400 mb-10">
            {subheadline}
          </p>

          <HeroAuthActions primaryLabel={primaryCtaLabel} />
        </section>

        {/* Core Capabilities */}
        <section aria-labelledby="capabilities-heading" className="mt-20">
          <h2
            id="capabilities-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-8"
          >
            Built for speed, clarity, and spatial thinking
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6 backdrop-blur-sm"
              >
                <h3 className="text-base font-medium text-zinc-100 mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section aria-labelledby="use-cases-heading" className="mt-20">
          <h2
            id="use-cases-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-8"
          >
            {useCasesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {useCases.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 flex items-start gap-3.5"
              >
                <CheckCircle2
                  size={18}
                  className="text-emerald-400 shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="text-base font-medium text-zinc-100 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="faq-heading" className="mt-20">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-8"
          >
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6"
              >
                <h3 className="text-base font-medium text-zinc-100 mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Links */}
        <section className="mt-20 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-medium text-white mb-2">
              Explore more ways to map with Helix Maps
            </h2>
            <p className="text-sm text-zinc-400">
              Switch seamlessly between mind mapping, roadmap planning, and 3D spatial exploration.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {relatedPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-emerald-500/40 hover:text-white transition-all"
              >
                {page.label}
                <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
