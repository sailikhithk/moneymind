import { useParams, useLocation } from "wouter";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { concepts } from "@/data/concepts";
import { moduleMap } from "@/data/modules";
import { cn } from "@/lib/utils";

const moduleColorMap: Record<string, { text: string; bg: string }> = {
  emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10" },
  blue: { text: "text-blue-400", bg: "bg-blue-500/10" },
  purple: { text: "text-purple-400", bg: "bg-purple-500/10" },
  orange: { text: "text-orange-400", bg: "bg-orange-500/10" },
  red: { text: "text-red-400", bg: "bg-red-500/10" },
  teal: { text: "text-teal-400", bg: "bg-teal-500/10" },
  indigo: { text: "text-indigo-400", bg: "bg-indigo-500/10" },
  gold: { text: "text-yellow-400", bg: "bg-yellow-500/10" },
  amber: { text: "text-amber-400", bg: "bg-amber-500/10" },
  slate: { text: "text-slate-400", bg: "bg-slate-500/10" },
};

const difficultyColors: Record<string, string> = {
  beginner: "text-emerald-400 bg-emerald-500/10",
  intermediate: "text-yellow-400 bg-yellow-500/10",
  advanced: "text-red-400 bg-red-500/10",
};

const marketLabel: Record<string, string> = {
  us: "🇺🇸 US",
  india: "🇮🇳 India",
  both: "🌐 Both",
};

export default function SearchResults() {
  const params = useParams<{ query: string }>();
  const [, navigate] = useLocation();
  const rawQuery = decodeURIComponent(params.query ?? "");

  const q = rawQuery.trim().toLowerCase();

  const results = q
    ? concepts.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.oneLiner.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.content.toLowerCase().includes(q) ||
          (moduleMap[c.module]?.title ?? "")
            .toLowerCase()
            .includes(q)
      )
    : [];

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/")}
        className="mb-4 gap-2 text-muted-foreground hover:text-foreground -ml-2"
        data-testid="button-back"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Search className="w-5 h-5 text-muted-foreground shrink-0" />
        <div>
          <h1
            className="text-lg font-bold text-foreground"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
            data-testid="search-query-title"
          >
            "{rawQuery}"
          </h1>
          <p className="text-xs text-muted-foreground">
            {results.length === 0
              ? "No results found"
              : `${results.length} concept${results.length !== 1 ? "s" : ""} found`}
          </p>
        </div>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="glass-card p-8 text-center">
          <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium text-muted-foreground">
            No concepts found for "{rawQuery}"
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Try different keywords or browse modules from the home page.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => navigate("/")}
            data-testid="button-browse-all"
          >
            Browse All Modules
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((concept) => {
            const module = moduleMap[concept.module];
            const colors =
              moduleColorMap[module?.color ?? "slate"] ??
              moduleColorMap.slate;

            return (
              <button
                key={concept.id}
                data-testid={`result-concept-${concept.id}`}
                onClick={() => navigate(`/concept/${concept.id}`)}
                className="glass-card-hover w-full p-4 text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3
                        className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors"
                        style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
                      >
                        {concept.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 leading-relaxed line-clamp-2">
                      {concept.oneLiner}
                    </p>
                    <div className="flex flex-wrap gap-2 items-center">
                      {module && (
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-[10px] capitalize",
                            colors.bg,
                            colors.text
                          )}
                        >
                          {module.title}
                        </Badge>
                      )}
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] capitalize",
                          difficultyColors[concept.difficulty]
                        )}
                      >
                        {concept.difficulty}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {marketLabel[concept.market]}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
