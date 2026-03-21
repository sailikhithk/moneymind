import { useLocation, useParams } from "wouter";
import {
  Landmark,
  BarChart3,
  Search,
  TrendingUp,
  Target,
  Layers,
  Shield,
  Wallet,
  CircleDollarSign,
  Globe,
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { modules, moduleMap } from "@/data/modules";
import { concepts } from "@/data/concepts";
import { conceptImages } from "@/data/conceptImages";
import { cn } from "@/lib/utils";

const moduleIcons: Record<string, React.ElementType> = {
  Landmark,
  BarChart3,
  Search,
  TrendingUp,
  Target,
  Layers,
  Shield,
  Wallet,
  Bitcoin: CircleDollarSign,
  Globe,
};

const moduleColorMap: Record<
  string,
  { text: string; bg: string; border: string; gradient: string }
> = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/20",
    gradient: "from-emerald-500/10",
  },
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-500/15",
    border: "border-blue-500/20",
    gradient: "from-blue-500/10",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500/15",
    border: "border-purple-500/20",
    gradient: "from-purple-500/10",
  },
  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/15",
    border: "border-orange-500/20",
    gradient: "from-orange-500/10",
  },
  red: {
    text: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/20",
    gradient: "from-red-500/10",
  },
  teal: {
    text: "text-teal-400",
    bg: "bg-teal-500/15",
    border: "border-teal-500/20",
    gradient: "from-teal-500/10",
  },
  indigo: {
    text: "text-indigo-400",
    bg: "bg-indigo-500/15",
    border: "border-indigo-500/20",
    gradient: "from-indigo-500/10",
  },
  gold: {
    text: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/20",
    gradient: "from-yellow-500/10",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/20",
    gradient: "from-amber-500/10",
  },
  slate: {
    text: "text-slate-400",
    bg: "bg-slate-500/15",
    border: "border-slate-500/20",
    gradient: "from-slate-500/10",
  },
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

export default function ModulePage() {
  const params = useParams<{ moduleId: string }>();
  const [, navigate] = useLocation();

  const module = moduleMap[params.moduleId ?? ""];

  if (!module) {
    return (
      <div className="px-6 py-8 text-center text-muted-foreground">
        Module not found.
      </div>
    );
  }

  const colors = moduleColorMap[module.color] ?? moduleColorMap.slate;
  const IconComponent = moduleIcons[module.icon] ?? Landmark;
  const moduleConcepts = concepts.filter((c) => c.module === module.id);

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto">
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/")}
        className="mb-4 gap-2 text-muted-foreground hover:text-foreground -ml-2"
        data-testid="button-back-home"
      >
        <ArrowLeft className="w-4 h-4" />
        All Modules
      </Button>

      {/* Module header */}
      <div
        className={cn(
          "glass-card p-6 mb-8 bg-gradient-to-r to-transparent",
          colors.gradient
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0",
              colors.bg
            )}
          >
            <IconComponent className={cn("w-7 h-7", colors.text)} />
          </div>
          <div className="flex-1 min-w-0">
            <h1
              className="text-xl font-bold text-foreground mb-1"
              style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
              data-testid="module-title"
            >
              {module.title}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {module.description}
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <span className={cn("font-mono font-medium", colors.text)}>
                {moduleConcepts.length} concepts
              </span>
              <span className="text-muted-foreground">
                {module.sections.length} sections
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {module.sections.map((section) => {
          const sectionConcepts = section.concepts
            .map((id) => concepts.find((c) => c.id === id))
            .filter(Boolean) as typeof concepts;

          if (sectionConcepts.length === 0) return null;

          return (
            <div key={section.id}>
              <h2
                className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
              >
                <div
                  className={cn("w-1 h-4 rounded-full", colors.bg, `!${colors.bg}`)}
                  style={{
                    background: `hsl(var(--module-color, 160 84% 39%))`,
                  }}
                />
                {section.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sectionConcepts.map((concept) => {
                  const imgUrl = conceptImages[concept.id];
                  return (
                    <button
                      key={concept.id}
                      data-testid={`card-concept-${concept.id}`}
                      onClick={() => navigate(`/concept/${concept.id}`)}
                      className="glass-card-hover text-left group cursor-pointer w-full overflow-hidden"
                    >
                      {/* Thumbnail */}
                      {imgUrl && (
                        <div className="relative h-28 w-full overflow-hidden">
                          <img
                            src={imgUrl}
                            alt={concept.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLElement).parentElement!.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                      )}

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3
                            className="font-medium text-sm text-foreground group-hover:text-primary transition-colors leading-tight"
                            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
                          >
                            {concept.title}
                          </h3>
                          <div className="flex gap-1.5 shrink-0">
                            <span
                              className={cn(
                                "text-[10px] px-1.5 py-0.5 rounded font-medium",
                                difficultyColors[concept.difficulty]
                              )}
                            >
                              {concept.difficulty}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                          {concept.oneLiner}
                        </p>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {marketLabel[concept.market]}
                          </span>
                          <ArrowRight
                            className={cn(
                              "w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform",
                              colors.text
                            )}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
