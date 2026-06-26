export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  tag: string;
  size?: "large" | "medium" | "small";
}

export const FEATURES: Feature[] = [
  {
    id: 1,
    icon: "chart-pie",
    title: "Intelligent Analytics",
    description:
      "Surface real-time insights across your entire data stack with AI-powered dashboards that learn your business patterns and surface anomalies before they become problems.",
    tag: "Core",
    size: "large",
  },
  {
    id: 2,
    icon: "arrow-trending-up",
    title: "Predictive Automation",
    description:
      "Train custom models on your proprietary data to automate decision-making pipelines across finance, operations, and customer experience.",
    tag: "AI",
    size: "medium",
  },
  {
    id: 3,
    icon: "arrow-path",
    title: "Continuous Sync",
    description:
      "Zero-latency data synchronization across 200+ enterprise connectors. Your pipelines never sleep.",
    tag: "Infrastructure",
    size: "medium",
  },
  {
    id: 4,
    icon: "link",
    title: "Universal Connectors",
    description:
      "One-click integrations with your existing stack. Plug into CRMs, data warehouses, and SaaS tools instantly.",
    tag: "Integrations",
    size: "small",
  },
  {
    id: 5,
    icon: "cog-8-tooth",
    title: "No-Code Pipeline Builder",
    description:
      "Drag-and-drop automation workflows without writing a single line of code. Ship in hours, not weeks.",
    tag: "Productivity",
    size: "small",
  },
  {
    id: 6,
    icon: "cube-16",
    title: "3D Data Modeling",
    description:
      "Visualize complex multi-dimensional datasets in interactive 3D space for deeper pattern recognition.",
    tag: "Visualization",
    size: "medium",
  },
];
