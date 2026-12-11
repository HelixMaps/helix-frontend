import { NextResponse } from "next/server";
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Public SEO/marketing and crawler endpoints must bypass clerkMiddleware so
 * Clerk's dev-browser handshake never issues a 307 redirect to
 * *.clerk.accounts.dev (which serves `X-Robots-Tag: noindex, nofollow`).
 * Client-side <ClerkProvider> still hydrates auth state on these pages.
 */
const isSeoPublicPage = createRouteMatcher([
  "/",
  "/mindmap-builder(.*)",
  "/roadmap-builder(.*)",
  "/3d-architecture-canvas(.*)",
  "/opengraph-image(.*)",
  "/manifest.webmanifest",
  "/sitemap.xml",
  "/robots.txt",
]);

/**
 * Public routes — no auth required.
 * /dashboard and /share are accessible without signing in.
 * Everything else is protected by default.
 */
const isPublicRoute = createRouteMatcher([
  "/",
  "/mindmap-builder(.*)",
  "/roadmap-builder(.*)",
  "/3d-architecture-canvas(.*)",
  "/dashboard(.*)",
  "/share(.*)",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/sitemap.xml",
  "/robots.txt",
  "/opengraph-image(.*)",
  "/manifest.webmanifest",
]);

const clerkHandler = clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export default function proxy(request, event) {
  if (
    isSeoPublicPage(request) &&
    !request.nextUrl.searchParams.has("__clerk_handshake")
  ) {
    return NextResponse.next();
  }

  return clerkHandler(request, event);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|xml|txt)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
