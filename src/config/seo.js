export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://helixmaps.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Helix Maps";

export const LAST_MODIFIED = new Date("2026-12-07T00:00:00.000Z");

export const DEFAULT_TITLE =
  "Helix Maps — Free Mind Map & Roadmap Builder in 2D & 3D";

export const DEFAULT_DESCRIPTION =
  "Helix Maps is a fast, frictionless mind map builder and roadmap builder on an infinite 2D and 3D spatial canvas. Visually architect ideas, product roadmaps, and system diagrams in real time.";

export const DEFAULT_KEYWORDS = [
  "Helix Maps",
  "Helix",
  "mindmap builder",
  "mind map builder",
  "online mind map maker",
  "roadmap builder",
  "product roadmap builder",
  "visual roadmap tool",
  "3D mind map",
  "system architecture diagram",
  "infinite canvas",
  "collaborative mind mapping",
];

/**
 * Builds canonical and social metadata for a given route.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = DEFAULT_KEYWORDS,
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: fullUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Visual Mind Map & Roadmap Builder`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

/**
 * Generates SoftwareApplication + optional FAQPage JSON-LD payloads.
 */
export function buildStructuredData({
  name = SITE_NAME,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  faqs = [],
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

  const graph = [
    {
      "@type": "SoftwareApplication",
      name,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      url,
      description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Infinite 2D and 3D spatial canvas",
        "Interactive mind map builder with auto-layout",
        "Visual product and project roadmap builder",
        "Real-time multiplayer collaboration and sharing",
        "Export mind maps and roadmaps to PNG and PDF",
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export const HOME_FAQS = [
  {
    question: "What is Helix Maps?",
    answer:
      "Helix Maps is a web-based mind map builder, roadmap builder, and 2D/3D spatial workspace designed to help individuals and teams visually organize ideas, system architectures, and project plans.",
  },
  {
    question: "Can I use Helix Maps as a mindmap builder without signing up?",
    answer:
      "Yes. Click Try for Free to launch an instant sandbox canvas in your browser with no account required. When you want cloud sync, team sharing, and saved workspaces, you can sign up for free.",
  },
  {
    question: "How does Helix Maps work as a roadmap builder?",
    answer:
      "You can structure milestones, dependencies, tasks, and notes on an infinite canvas, color-code nodes by phase or priority, auto-organize layouts, and share live read-only or collaborative links with stakeholders.",
  },
  {
    question: "What makes the 3D spatial view unique?",
    answer:
      "With one toggle, Helix Maps elevates your 2D mind map or roadmap into an interactive 3D architectural view where node depth and hierarchy make complex graphs easier to inspect and present.",
  },
];
