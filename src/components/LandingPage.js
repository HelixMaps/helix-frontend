import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Share2,
  Workflow,
  Cpu,
  Sparkles,
  GitBranch,
  Layers,
  Map,
  Milestone,
  Box,
} from "lucide-react";
import {
  BackgroundElements,
  MarketingFooter,
  MarketingHeader,
} from "@/components/MarketingChrome";
import { HeroAuthActions } from "@/components/LandingAuthControls";
import { HOME_FAQS } from "@/config/seo";

function CanvasPreview() {
  return (
    <div className="relative hidden lg:block w-full max-w-[500px] ml-auto select-none">
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-500/20 via-white/5 to-cyan-500/20 blur-xl opacity-70" />

      <div className="relative rounded-2xl border border-white/10 bg-[#0A0A0C]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            product-roadmap-mindmap.hlx
          </div>
          <div className="flex -space-x-1.5">
            {[
              {
                label: "V",
                classes:
                  "bg-emerald-500/20 border-emerald-400/50 text-emerald-300",
              },
              {
                label: "S",
                classes: "bg-cyan-500/20 border-cyan-400/50 text-cyan-300",
              },
              {
                label: "H",
                classes: "bg-violet-500/20 border-violet-400/50 text-violet-300",
              },
            ].map((avatar) => (
              <div
                key={avatar.label}
                className={`w-5 h-5 rounded-full border flex items-center justify-center text-[9px] font-medium ${avatar.classes}`}
              >
                {avatar.label}
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative h-[340px] w-full p-6 overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient
                id="edge-grad-1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <path
              d="M 185 88 C 235 88, 235 165, 285 165"
              fill="none"
              stroke="url(#edge-grad-1)"
              strokeWidth="1.5"
            />
            <path
              d="M 115 122 C 115 175, 115 185, 115 225"
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          <div
            className="absolute top-12 left-7 w-44 rounded-xl border border-emerald-500/40 bg-[#111315] p-3.5 shadow-[0_0_25px_-5px_rgba(16,185,129,0.25)]"
            style={{ animation: "float-slow 5s ease-in-out infinite" }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                <Sparkles size={11} /> Core Engine
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <p className="text-xs font-medium text-zinc-100">Neural Sync v2</p>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              CRDT state engine
            </p>
          </div>

          <div
            className="absolute top-32 right-6 w-44 rounded-xl border border-white/10 bg-[#111315]/95 p-3.5 shadow-xl hover:border-cyan-400/40 transition-colors"
            style={{ animation: "float-slow 6s ease-in-out infinite 1s" }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                <GitBranch size={11} /> Q2 Roadmap
              </span>
            </div>
            <p className="text-xs font-medium text-zinc-100">
              3D Spatial Mode
            </p>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Interactive node depth
            </p>
          </div>

          <div className="absolute bottom-7 left-7 w-44 rounded-xl border border-white/[0.08] bg-[#111315]/80 p-3 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
              <Layers size={11} /> Mind Map
            </div>
            <p className="text-xs font-medium text-zinc-300">
              Infinite Spatial Grid
            </p>
          </div>

          <div className="absolute bottom-14 right-16 flex items-center gap-1.5 pointer-events-none">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 1L5.5 12.5L7.5 7.5L12.5 5.5L1 1Z"
                fill="#34d399"
                stroke="#050505"
                strokeWidth="1.2"
              />
            </svg>
            <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-semibold text-black shadow-lg">
              Alex
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    icon: Workflow,
    title: "Visual Mind Map Builder",
    desc: "Capture ideas on an infinite canvas with fast keyboard shortcuts, smart node placement, and freehand canvas notes.",
  },
  {
    icon: Share2,
    title: "Collaborative Roadmap Builder",
    desc: "Plan product milestones, dependencies, and engineering sprints with live team access and shareable links.",
  },
  {
    icon: Cpu,
    title: "2D & 3D Spatial Architecture",
    desc: "Auto-organizing layouts, magnetic connectors, and instant 3D elevation to inspect complex systems at a glance.",
  },
];

const workflows = [
  {
    icon: Map,
    href: "/mindmap-builder",
    title: "Online Mind Map Builder",
    desc: "Brainstorm concepts, organize study notes, and branch complex topics visually without fighting rigid templates.",
    cta: "Explore Mind Map Builder",
  },
  {
    icon: Milestone,
    href: "/roadmap-builder",
    title: "Product & Project Roadmap Builder",
    desc: "Turn scattered tasks into clear visual roadmaps with themed milestone nodes, dependencies, and PDF/PNG exports.",
    cta: "Explore Roadmap Builder",
  },
  {
    icon: Box,
    href: "/3d-architecture-canvas",
    title: "3D System Architecture Canvas",
    desc: "Switch any diagram into an interactive 3D spatial world to present layered software architectures and workflows.",
    cta: "Explore 3D Canvas",
  },
];

const steps = [
  {
    step: "01",
    title: "Start Mapping Instantly",
    desc: "Open the Helix Maps sandbox with zero signup required, or create an account to save unlimited workspaces in the cloud.",
  },
  {
    step: "02",
    title: "Structure with Smart Nodes",
    desc: "Add ideas, tasks, resources, and canvas notes. Use auto-layout and color themes to turn messy brainstorming into a clean mind map or roadmap.",
  },
  {
    step: "03",
    title: "Inspect in 3D & Share",
    desc: "Toggle 3D elevation to explore node hierarchy, invite collaborators by email, or export high-resolution PNG and PDF snapshots.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#050505] text-zinc-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
      <BackgroundElements />
      <MarketingHeader />

      <main className="relative z-10 flex flex-col justify-center flex-1 px-6 pt-16 pb-20 lg:py-24 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-emerald-300 uppercase shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Helix v1.0 is now live
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[68px] font-medium tracking-tight leading-[1.06] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-400 mb-6">
              The canvas for the <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-white via-emerald-100 to-zinc-400 bg-clip-text text-transparent">
                complex mind.
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-zinc-400 mb-10">
              Untangle your thoughts. Helix provides a frictionless, infinite
              spatial workspace to visually architect ideas, systems, and
              workflows.
            </p>

            <HeroAuthActions primaryLabel="Try for Free" />
          </div>

          <div className="lg:col-span-5">
            <CanvasPreview />
          </div>
        </section>

        {/* Core Feature Grid */}
        <section aria-labelledby="features-heading" className="mt-28 lg:mt-36">
          <h2 id="features-heading" className="sr-only">
            Helix Maps Features
          </h2>
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6 backdrop-blur-sm hover:border-emerald-500/30 hover:bg-white/[0.03] transition-all duration-300"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 group-hover:border-emerald-500/30 group-hover:text-emerald-400 group-hover:shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)] transition-all">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-medium text-zinc-100 mb-1.5">
                  {title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dedicated Workflows */}
        <section aria-labelledby="workflows-heading" className="mt-24">
          <div className="max-w-2xl mb-10">
            <h2
              id="workflows-heading"
              className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3"
            >
              One infinite canvas for mind maps, roadmaps, and 3D diagrams
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Whether you need a lightweight mindmap builder for daily
              brainstorming or a structured roadmap builder for shipping
              products, Helix Maps adapts to how you think.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {workflows.map(({ icon: Icon, href, title, desc, cta }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 hover:border-emerald-500/40 hover:bg-white/[0.035] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-emerald-400">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-lg font-medium text-zinc-100 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300 group-hover:text-emerald-200">
                  {cta}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section aria-labelledby="how-it-works-heading" className="mt-24">
          <h2
            id="how-it-works-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-8"
          >
            How Helix Maps works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6"
              >
                <span className="text-xs font-mono text-emerald-400 tracking-wider">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-medium text-zinc-100 mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="home-faq-heading" className="mt-24">
          <h2
            id="home-faq-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-8"
          >
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HOME_FAQS.map((faq) => (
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
      </main>

      <MarketingFooter />
    </div>
  );
}