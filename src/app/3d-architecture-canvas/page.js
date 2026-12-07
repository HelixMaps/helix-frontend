import SeoLandingTemplate from "@/components/SeoLandingTemplate";
import { buildPageMetadata, buildStructuredData } from "@/config/seo";

const PAGE_TITLE = "3D System Architecture & Spatial Diagram Canvas";
const PAGE_DESCRIPTION =
  "Design software systems, microservices, and complex workflows in 2D and 3D with Helix Maps. Inspect layered architecture graphs on an infinite spatial canvas.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/3d-architecture-canvas",
  keywords: [
    "3D architecture diagram",
    "system architecture tool",
    "spatial canvas",
    "3D mind map",
    "workflow diagram builder",
    "Helix Maps",
  ],
});

const faqs = [
  {
    question: "How does the 3D architecture view work in Helix Maps?",
    answer:
      "Every node carries configurable elevation. Switching to 3D mode transforms your 2D diagram into an interactive spatial scene where depth separates core services, layers, and dependencies.",
  },
  {
    question: "Do I have to build diagrams in 3D from scratch?",
    answer:
      "No. You can build rapidly in familiar 2D mode and toggle 3D visualization anytime without rebuilding your graph.",
  },
  {
    question: "Who is the 3D spatial canvas built for?",
    answer:
      "Software architects, engineering leads, founders, and researchers mapping complex distributed systems, AI pipelines, or multi-layered workflows.",
  },
  {
    question: "Can I share interactive 3D maps via URL?",
    answer:
      "Yes. Shared links can open directly in 3D view so reviewers can pan, inspect nodes, and fork the architecture.",
  },
];

export default function ArchitectureCanvasPage() {
  const structuredData = buildStructuredData({
    name: "Helix Maps 3D Architecture Canvas",
    description: PAGE_DESCRIPTION,
    path: "/3d-architecture-canvas",
    faqs,
  });

  return (
    <SeoLandingTemplate
      badge="Helix Maps • 3D Spatial Canvas"
      headline="Architect systems on a"
      headlineAccent="2D & 3D spatial canvas."
      subheadline="Go beyond flat flowcharts. Model APIs, data pipelines, and multi-team workflows in 2D, then elevate them into an interactive 3D view to make hierarchy effortless to grasp."
      primaryCtaLabel="Launch 3D Canvas"
      capabilities={[
        {
          title: "Elevation-Based Hierarchy",
          description:
            "Assign depth to core engines, edge layers, and sub-components so system architecture reads naturally at a glance.",
        },
        {
          title: "Clean Auto-Layout Engine",
          description:
            "Untangle dense dependency graphs in one click before exporting or presenting to your engineering team.",
        },
        {
          title: "Shareable Interactive Previews",
          description:
            "Send a direct link to any architecture diagram with view-only or collaborative editing controls.",
        },
      ]}
      useCasesTitle="Ideal for technical teams and systems thinkers"
      useCases={[
        {
          title: "Microservices & Cloud Topology",
          description:
            "Separate ingress, services, queues, and databases visually across spatial depth layers.",
        },
        {
          title: "AI Agent & Data Workflows",
          description:
            "Trace prompts, tools, memory stores, and orchestration loops without cluttered crossing lines.",
        },
        {
          title: "Onboarding & Architecture Reviews",
          description:
            "Give new engineers an interactive map they can explore instead of outdated static diagrams.",
        },
        {
          title: "Technical Specs & Proposals",
          description:
            "Export crisp PNG or PDF architecture snapshots directly into RFCs and design docs.",
        },
      ]}
      faqs={faqs}
      relatedPages={[
        { href: "/mindmap-builder", label: "Mind Map Builder" },
        { href: "/roadmap-builder", label: "Roadmap Builder" },
        { href: "/", label: "Helix Maps Home" },
      ]}
      structuredData={structuredData}
    />
  );
}
