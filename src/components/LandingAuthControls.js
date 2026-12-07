"use client";

import React from "react";
import Link from "next/link";
import { useUser, SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

/**
 * Header auth links that render crawlable <Link> elements immediately during SSR
 * and adapt once Clerk client auth state resolves.
 */
export function HeaderAuthActions() {
  const { user, isLoaded } = useUser();

  if (isLoaded && user) {
    return (
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_0_20px_rgba(255,255,255,0.15)] hover:bg-zinc-200 transition-all"
        >
          Open Workspace
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 sm:gap-5">
      <Link
        href="/sign-in"
        className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
      >
        Sign In
      </Link>
      <Link
        href="/sign-up"
        className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_0_20px_rgba(255,255,255,0.15)] hover:bg-zinc-200 active:scale-[0.98] transition-all"
      >
        Get Started
      </Link>
    </div>
  );
}

/**
 * Hero CTA block with immediate SSR <Link> rendering (no loading spinner blocking crawlers).
 */
export function HeroAuthActions({ primaryLabel = "Try for Free" }) {
  const { user, isLoaded } = useUser();

  if (isLoaded && user) {
    return (
      <div className="w-full max-w-md min-h-[68px]">
        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-2 pl-3.5 shadow-xl">
          <div className="flex items-center gap-3">
            {user.imageUrl ? (
              <img
                src={user.imageUrl}
                alt="Avatar"
                className="w-8 h-8 rounded-full ring-1 ring-white/20 object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-white/10" />
            )}
            <div className="flex flex-col">
              <span className="text-xs text-zinc-500">Welcome back</span>
              <span className="text-sm font-medium text-zinc-200 truncate max-w-[140px]">
                {user?.fullName || user.username || "User"}
              </span>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="group flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-zinc-200 transition-all"
          >
            Open Workspace
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md min-h-[68px]">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap sm:flex-nowrap gap-3.5">
          <Link
            href="/dashboard?try=true"
            className="group flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),0_0_30px_-5px_rgba(255,255,255,0.25)] hover:bg-zinc-200 active:scale-[0.98] transition-all"
          >
            {primaryLabel}
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          {isLoaded ? (
            <SignInButton mode="modal" fallbackRedirectUrl="/dashboard">
              <button
                type="button"
                className="flex-1 sm:flex-initial flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:border-white/20 hover:text-white transition-all cursor-pointer"
              >
                Log In
              </button>
            </SignInButton>
          ) : (
            <Link
              href="/sign-in"
              className="flex-1 sm:flex-initial flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:border-white/20 hover:text-white transition-all"
            >
              Log In
            </Link>
          )}
        </div>
        <span className="text-xs text-zinc-500 flex items-center gap-1.5 pl-0.5">
          <span className="w-1 h-1 rounded-full bg-zinc-600" />
          Instant sandbox access — no account required.
        </span>
      </div>
    </div>
  );
}
