import type { ToolCategory, ToolInfo } from "../types";

interface Props {
  tool: ToolInfo;
}

const CATEGORY_STYLES: Record<ToolCategory, { bg: string; text: string }> = {
  LMS: { bg: "bg-primary/10", text: "text-primary" },
  Assessment: { bg: "bg-secondary/10", text: "text-secondary" },
  Engagement: { bg: "bg-accent/10", text: "text-accent" },
  Video: { bg: "bg-muted", text: "text-muted-foreground" },
  Survey: { bg: "bg-secondary/10", text: "text-secondary" },
  ePortfolio: { bg: "bg-primary/10", text: "text-primary" },
  "Adaptive Practice": { bg: "bg-accent/10", text: "text-accent" },
  "Skills Training": { bg: "bg-muted", text: "text-muted-foreground" },
};

export default function ToolCard({ tool }: Props) {
  const style = CATEGORY_STYLES[tool.category];

  return (
    <div
      data-ocid={`tool.card.${tool.id}`}
      className="bg-card border border-border rounded-lg p-4 flex flex-col gap-2 hover:shadow-md transition-smooth"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-sm text-foreground leading-tight">
          {tool.name}
        </h3>
        <span
          className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${style.bg} ${style.text}`}
        >
          {tool.category}
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {tool.description}
      </p>
      <ul className="space-y-1 mt-1">
        {tool.useCases.map((uc) => (
          <li
            key={uc}
            className="text-xs text-foreground flex gap-1.5 items-start"
          >
            <span className="text-primary mt-0.5 shrink-0">✓</span>
            <span>{uc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
