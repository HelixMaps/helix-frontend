import SeoLandingTemplate from "@/components/SeoLandingTemplate";
import { buildPageMetadata, buildStructuredData } from "@/config/seo";

const PAGE_TITLE = "Visual Product & Project Roadmap Builder";
const PAGE_DESCRIPTION =
  "Build clear product, engineering, and learning roadmaps with Helix Maps. A flexible visual roadmap builder with milestone dependencies, auto-layout, team sharing, and PDF export.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/roadmap-builder",
  keywords: [
    "roadmap builder",
    "product roadmap builder",
    "project roadmap tool",
    "visual roadmap maker",
    "engineering roadmap software",
    "Helix Maps",
  ],
});

const faqs = [
  {
    question: "Can I use Helix Maps as a product roadmap builder?",
    answer:
      "Yes. You can map quarters, phases, epics, and dependencies as connected nodes, apply distinct color themes by status or team, and share live links with stakeholders.",
  },
  {
    question: "How is a spatial roadmap builder better than static slides?",
    answer:
      "Instead of cramming milestones into rigid tables, an infinite spatial canvas lets you show real dependencies, branching initiatives, and nested execution details without running out of space.",
  },
  {
    question: "Can teammates view or edit my roadmap?",
    answer:
      "Yes. Invite team members with editor or viewer permissions, or publish a shareable link so anyone can inspect or fork the roadmap into their own workspace.",
  },
  {
    question: "Can I export my roadmap for decks and documentation?",
    answer:
      "Yes. Export crisp PNG images or PDF documents directly from the Helix Maps toolbar.",
  },
];

export default function RoadmapBuilderPage() {
  const structuredData = buildStructuredData({
    name: "Helix Maps Roadmap Builder",
    description: PAGE_DESCRIPTION,
    path: "/roadmap-builder",
    faqs,
  });

  return (
    <SeoLandingTemplate
      badge="Helix Maps • Roadmap Builder"
      headline="The visual"
      headlineAccent="roadmap builder for builders."
      subheadline="Turn strategic goals into connected milestones and dependencies. Design product roadmaps, engineering plans, and learning paths on an infinite 2D/3D canvas."
      primaryCtaLabel="Open Roadmap Builder"
      capabilities={[
        {
          title: "Dependency-First Planning",
          description:
            "Link sequential milestones, parallel workstreams, and blockers using animated magnetic connectors.",
        },
        {
          title: "Color-Coded Phases & Themes",
          description:
            "Distinguish Now, Next, and Later initiatives—or engineering, design, and GTM tracks—with themed node cards.",
        },
        {
          title: "Stakeholder Sharing & Forking",
          description:
            "Send read-only links for executive alignment or invite collaborators directly into your cloud workspace.",
        },
      ]}
      useCasesTitle="Popular roadmaps built in Helix Maps"
      useCases={[
        {
          title: "SaaS Product Roadmaps",
          description:
            "Align founders, PMs, and engineers around quarterly releases, customer requests, and launch milestones.",
        },
        {
          title: "Technical & Platform Migration Plans",
          description:
            "Visualize service cutovers, infrastructure prerequisites, and rollout phases clearly.",
        },
        {
          title: "Startup Go-To-Market Roadmaps",
          description:
            "Map product readiness alongside content, SEO, partnerships, and launch checklists.",
        },
        {
          title: "Developer & Career Learning Roadmaps",
          description:
            "Create interactive skill trees and step-by-step study paths you can share publicly.",
        },
      ]}
      faqs={faqs}
      relatedPages={[
        { href: "/mindmap-builder", label: "Mind Map Builder" },
        { href: "/3d-architecture-canvas", label: "3D Architecture Canvas" },
        { href: "/", label: "Helix Maps Home" },
      ]}
      structuredData={structuredData}
    />
  );
}
