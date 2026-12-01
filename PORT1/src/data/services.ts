/**
 * Services — one discipline per spectral band.
 * `icon` keys map to Lucide components in the Services section.
 */

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  accent: string; // spectral accent hex
  icon: "layers" | "database" | "box" | "sparkles" | "brain" | "terminal";
}

export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full Stack Web Development",
    tagline: "End-to-end products, engineered whole.",
    description:
      "Interfaces, APIs and data layers designed as one system — responsive, accessible and ready for real traffic.",
    accent: "#22D3EE",
    icon: "layers",
  },
  {
    id: "crm",
    title: "CRM Development",
    tagline: "Pipelines your team will actually use.",
    description:
      "Custom CRM platforms that model your sales process precisely — contacts, deals, automations and reporting in one calm surface.",
    accent: "#38BDF8",
    icon: "database",
  },
  {
    id: "3d-web",
    title: "3D Web Development",
    tagline: "Depth that earns attention.",
    description:
      "WebGL scenes, scroll-driven camera journeys and physically-based materials — performance-budgeted, never decoration for its own sake.",
    accent: "#8B5CF6",
    icon: "box",
  },
  {
    id: "ai-vibecoding",
    title: "AI Vibecoding",
    tagline: "Ship at the speed of thought.",
    description:
      "AI-assisted build loops that compress weeks of scaffolding into days — without surrendering code quality or review discipline.",
    accent: "#E879F9",
    icon: "sparkles",
  },
  {
    id: "llm-engineering",
    title: "LLM / AI Engineering",
    tagline: "Intelligence, integrated responsibly.",
    description:
      "Retrieval, tool-calling and agent workflows wired into real products — evaluated, observable and safe to deploy.",
    accent: "#F472B6",
    icon: "brain",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    tagline: "Precision language for machines.",
    description:
      "Structured prompts and evaluation harnesses that turn vague ideas into deterministic, repeatable AI behaviour.",
    accent: "#FBBF24",
    icon: "terminal",
  },
];
