import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { TOOLS } from "../data/tools";
import type { ToolCategory } from "../types";
import ToolCard from "./ToolCard";

const ALL_CATEGORIES: ToolCategory[] = [
  "LMS",
  "Assessment",
  "Engagement",
  "Video",
  "Survey",
  "ePortfolio",
  "Adaptive Practice",
  "Skills Training",
];

export default function ToolLibrary() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | null>(
    null,
  );

  const filtered = useMemo(() => {
    return TOOLS.filter((t) => {
      const matchesSearch =
        search === "" ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === null || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-sm font-semibold text-foreground mb-3">
          Tool Reference Library
        </h2>
        <div className="relative mb-3">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            data-ocid="tool.search_input"
            placeholder="Search tools…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            data-ocid="tool.filter.all"
            onClick={() => setActiveCategory(null)}
            className={`text-xs px-2.5 py-1 rounded-full border transition-smooth ${
              activeCategory === null
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
            }`}
          >
            All
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`tool.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
              onClick={() =>
                setActiveCategory(activeCategory === cat ? null : cat)
              }
              className={`text-xs px-2.5 py-1 rounded-full border transition-smooth ${
                activeCategory === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filtered.length === 0 ? (
          <div
            data-ocid="tool.empty_state"
            className="text-center py-8 text-muted-foreground text-sm"
          >
            No tools match your search.
          </div>
        ) : (
          filtered.map((tool) => <ToolCard key={tool.id} tool={tool} />)
        )}
      </div>

      <div className="px-4 py-2 border-t border-border bg-muted/30 text-xs text-muted-foreground text-center">
        {filtered.length} of {TOOLS.length} tools shown
        {activeCategory && (
          <Badge variant="secondary" className="ml-2 text-xs">
            {activeCategory}
          </Badge>
        )}
      </div>
    </div>
  );
}
