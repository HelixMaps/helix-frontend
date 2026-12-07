import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Public routes — no auth required.
 * / and /dashboard are accessible without signing in.
 * Everything else is protected by default.
 */
const isPublicRoute = createRouteMatcher([
  "/",                          // landing page
  "/mindmap-builder(.*)",       // SEO landing page: mind map builder
  "/roadmap-builder(.*)",       // SEO landing page: roadmap builder
  "/3d-architecture-canvas(.*)",// SEO landing page: 3D canvas
  "/dashboard(.*)",             // workspace (guest access allowed)
  "/share(.*)",                 // public shared mind maps
  "/sign-in(.*)",               // clerk sign-in
  "/sign-up(.*)",               // clerk sign-up
  "/sitemap.xml",               // sitemap
  "/robots.txt",                // robots.txt
  "/opengraph-image(.*)",       // social preview image
  "/manifest.webmanifest",      // web app manifest
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|xml|txt)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
