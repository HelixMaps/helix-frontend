import SeoLandingTemplate from "@/components/SeoLandingTemplate";
import { buildPageMetadata, buildStructuredData } from "@/config/seo";

const PAGE_TITLE = "Free Online Mind Map Builder (2D & 3D)";
const PAGE_DESCRIPTION =
  "Create interactive mind maps online with Helix Maps. A fast, distraction-free mindmap builder featuring smart node placement, freehand notes, 3D visualization, and instant sharing.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/mindmap-builder",
  keywords: [
    "mindmap builder",
    "mind map builder",
    "online mind map maker",
    "free mind mapping tool",
    "3D mind map builder",
    "Helix Maps",
  ],
});

const faqs = [
  {
    question: "Is the Helix Maps mind map builder free to try?",
    answer:
      "Yes. You can launch the interactive mind map builder right away in guest sandbox mode with no sign-up required, or create a free account to save and sync your maps.",
  },
  {
    question: "How is Helix Maps different from traditional mindmap builders?",
    answer:
      "Helix Maps combines a snappy 2D infinite canvas with smart cascading node placement, handwriting canvas notes, auto-layout, and one-click 3D elevation.",
  },
  {
    question: "Can I export or share my mind maps?",
    answer:
      "Yes. You can export high-resolution PNG images and multi-page PDF snapshots, invite collaborators by email, or generate a public share link.",
  },
  {
    question: "Does it support keyboard-first brainstorming?",
    answer:
      "Yes. Quickly spawn connected child nodes, search across your graph, pan/zoom smoothly, and reorganize branches with automated layout tools.",
  },
];

export default function MindmapBuilderPage() {
  const structuredData = buildStructuredData({
    name: "Helix Maps Mind Map Builder",
    description: PAGE_DESCRIPTION,
    path: "/mindmap-builder",
    faqs,
  });

  return (
    <SeoLandingTemplate
      badge="Helix Maps • Mind Map Builder"
      headline="A faster, frictionless"
      headlineAccent="mind map builder."
      subheadline="Capture ideas at the speed of thought. Branch concepts, attach freehand notes, auto-organize messy brainstorms, and inspect your mind map in 2D or 3D."
      primaryCtaLabel="Open Mind Map Builder"
      capabilities={[
        {
          title: "Smart Cascading Placement",
          description:
            "Add child and sibling nodes cleanly without overlapping boxes or wrestling with manual alignment.",
        },
        {
          title: "Freehand Notes & Themes",
          description:
            "Annotate any region of your mind map with expressive canvas notes, custom node themes, and edge styles.",
        },
        {
          title: "Instant 2D & 3D Switching",
          description:
            "Draft rapidly in flat 2D, then switch to 3D elevation to present hierarchy and deep concept clusters.",
        },
      ]}
      useCasesTitle="What you can build with the Helix mindmap builder"
      useCases={[
        {
          title: "Product & Feature Brainstorming",
          description:
            "Map user problems, feature ideas, and technical tradeoffs in one shared spatial canvas before writing specs.",
        },
        {
          title: "Study Notes & Knowledge Graphs",
          description:
            "Break down complex subjects, books, and research topics into memorable visual branches.",
        },
        {
          title: "Content & Launch Strategy",
          description:
            "Connect audience segments, messaging pillars, and campaign deliverables visually.",
        },
        {
          title: "Team Workshops & Retrospectives",
          description:
            "Share a live workspace link so teammates can review, fork, or collaborate on the same mind map.",
        },
      ]}
      faqs={faqs}
      relatedPages={[
        { href: "/roadmap-builder", label: "Roadmap Builder" },
        { href: "/3d-architecture-canvas", label: "3D Architecture Canvas" },
        { href: "/", label: "Helix Maps Home" },
      ]}
      structuredData={structuredData}
    />
  );
}
