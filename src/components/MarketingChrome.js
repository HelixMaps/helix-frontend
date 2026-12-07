import React from "react";
import Link from "next/link";
import { HeaderAuthActions } from "@/components/LandingAuthControls";

export function BackgroundElements() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050505]">
      <style>
        {`
          @keyframes circuit-h {
            0% { transform: translateX(-200px); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateX(100vw); opacity: 0; }
          }
          @keyframes circuit-h-rev {
            0% { transform: translateX(100vw); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateX(-250px); opacity: 0; }
          }
          @keyframes circuit-v {
            0% { transform: translateY(-200px); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(100vh); opacity: 0; }
          }
          @keyframes pulse-node {
            0%, 100% { opacity: 0.3; transform: scale(0.85); }
            50% { opacity: 1; transform: scale(1.25); box-shadow: 0 0 14px 3px rgba(16, 185, 129, 0.5); }
          }
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
        `}
      </style>

      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-emerald-500/[0.07] blur-[130px]" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.04] blur-[140px]" />

      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute h-[1.5px] w-[180px] flex items-center justify-end"
          style={{
            top: "240px",
            left: 0,
            animation: "circuit-h 7s linear infinite",
          }}
        >
          <div className="w-full h-full bg-gradient-to-r from-transparent via-emerald-500/40 to-emerald-400" />
          <div className="w-[4px] h-[4px] rounded-full bg-white shadow-[0_0_12px_3px_#34d399] absolute right-0 translate-x-1/2" />
        </div>

        <div
          className="absolute h-[1.5px] w-[240px] flex items-center justify-start"
          style={{
            top: "520px",
            left: 0,
            animation: "circuit-h-rev 10s linear infinite 2s",
          }}
        >
          <div className="w-[4px] h-[4px] rounded-full bg-cyan-100 shadow-[0_0_12px_3px_#22d3ee] absolute left-0 -translate-x-1/2" />
          <div className="w-full h-full bg-gradient-to-l from-transparent via-cyan-500/40 to-cyan-400" />
        </div>

        <div
          className="absolute w-[1.5px] h-[160px] flex flex-col items-center justify-end"
          style={{
            left: "360px",
            top: 0,
            animation: "circuit-v 8s linear infinite 1s",
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent via-emerald-500/40 to-emerald-400" />
          <div className="w-[4px] h-[4px] rounded-full bg-white shadow-[0_0_12px_3px_#34d399] absolute bottom-0 translate-y-1/2" />
        </div>

        <div
          className="absolute w-[1.5px] h-[200px] flex flex-col items-center justify-end"
          style={{
            left: "840px",
            top: 0,
            animation: "circuit-v 11s linear infinite 3.5s",
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent via-cyan-500/30 to-cyan-400" />
          <div className="w-[4px] h-[4px] rounded-full bg-white shadow-[0_0_12px_3px_#22d3ee] absolute bottom-0 translate-y-1/2" />
        </div>

        <div
          className="absolute w-[5px] h-[5px] rounded-full bg-emerald-400"
          style={{
            top: "238px",
            left: "358px",
            animation: "pulse-node 3s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[5px] h-[5px] rounded-full bg-cyan-400"
          style={{
            top: "518px",
            left: "838px",
            animation: "pulse-node 4s ease-in-out infinite 1.5s",
          }}
        />
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 15%, #050505 85%)",
        }}
      />
    </div>
  );
}

const navLinks = [
  { href: "/mindmap-builder", label: "Mind Map Builder" },
  { href: "/roadmap-builder", label: "Roadmap Builder" },
  { href: "/3d-architecture-canvas", label: "3D Canvas" },
];

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.05] bg-[#050505]/70 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-emerald-500/40 transition-colors">
              <img
                src="/helix-logo.svg"
                alt="Helix Maps Logo"
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="text-sm font-semibold tracking-widest text-zinc-100 uppercase">
              Helix Maps
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm text-zinc-400"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <HeaderAuthActions />
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.05] py-8 px-6 max-w-7xl mx-auto w-full flex flex-col gap-6 text-xs text-zinc-500">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-2.5 text-zinc-300 font-medium">
          <img
            src="/helix-logo.svg"
            alt="Helix Maps"
            className="h-4 w-4 object-contain"
          />
          <span>Helix Maps — Mind Map & Roadmap Builder</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link
            href="/mindmap-builder"
            className="hover:text-white transition-colors"
          >
            Mind Map Builder
          </Link>
          <Link
            href="/roadmap-builder"
            className="hover:text-white transition-colors"
          >
            Roadmap Builder
          </Link>
          <Link
            href="/3d-architecture-canvas"
            className="hover:text-white transition-colors"
          >
            3D Architecture Canvas
          </Link>
          <Link
            href="/dashboard?try=true"
            className="hover:text-emerald-400 transition-colors"
          >
            Launch Sandbox
          </Link>
        </nav>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 justify-between items-center border-t border-white/[0.04] pt-4">
        <p>© 2026 Helix Maps. Happy Mappings!</p>
        <p>
          Built with <span className="text-red-400">♥</span> by Vish
        </p>
      </div>
    </footer>
  );
}
