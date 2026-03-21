import { useLocation } from "wouter";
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
  ArrowRight,
  Network,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { modules } from "@/data/modules";
import { concepts } from "@/data/concepts";
import { moduleImages } from "@/data/conceptImages";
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
  { text: string; bg: string; border: string; ring: string }
> = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/20",
    ring: "ring-emerald-500/20",
  },
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-500/15",
    border: "border-blue-500/20",
    ring: "ring-blue-500/20",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500/15",
    border: "border-purple-500/20",
    ring: "ring-purple-500/20",
  },
  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/15",
    border: "border-orange-500/20",
    ring: "ring-orange-500/20",
  },
  red: {
    text: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/20",
    ring: "ring-red-500/20",
  },
  teal: {
    text: "text-teal-400",
    bg: "bg-teal-500/15",
    border: "border-teal-500/20",
    ring: "ring-teal-500/20",
  },
  indigo: {
    text: "text-indigo-400",
    bg: "bg-indigo-500/15",
    border: "border-indigo-500/20",
    ring: "ring-indigo-500/20",
  },
  gold: {
    text: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/20",
    ring: "ring-yellow-500/20",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/20",
    ring: "ring-amber-500/20",
  },
  slate: {
    text: "text-slate-400",
    bg: "bg-slate-500/15",
    border: "border-slate-500/20",
    ring: "ring-slate-500/20",
  },
};

export default function Home() {
  const [, navigate] = useLocation();

  const getConceptCount = (moduleId: string) => {
    return concepts.filter((c) => c.module === moduleId).length;
  };

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto">
      {/* Hero */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Financial Learning Platform
        </div>

        <h1
          className="text-xl font-bold text-foreground mb-2"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          data-testid="hero-title"
        >
          MoneyMind
        </h1>
        <p
          className="text-lg font-semibold text-muted-foreground mb-4"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          Master Money &amp; Markets
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
          <span className="flex items-center gap-1.5 font-mono">
            <span className="text-primary font-semibold">83+</span> concepts
          </span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-1.5 font-mono">
            <span className="text-yellow-400 font-semibold">10</span> modules
          </span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-1.5">
            🇺🇸 US &amp; 🇮🇳 India Markets
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => navigate("/mindmap")}
            data-testid="button-explore-mindmap"
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
          >
            <Network className="w-4 h-4" />
            Explore Mindmap
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/module/stock-market-fundamentals")}
            data-testid="button-start-learning"
            className="gap-2"
          >
            Start Learning
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Module cards grid */}
      <div className="mb-6">
        <h2
          className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          All Modules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((module, index) => {
            const IconComponent = moduleIcons[module.icon] ?? Landmark;
            const colors = moduleColorMap[module.color] ?? moduleColorMap.slate;
            const conceptCount = getConceptCount(module.id);

            const heroImg = moduleImages[module.id];

            return (
              <button
                key={module.id}
                data-testid={`card-module-${module.id}`}
                onClick={() => navigate(`/module/${module.id}`)}
                className="glass-card-hover text-left group cursor-pointer w-full overflow-hidden"
              >
                {/* Module hero image */}
                {heroImg && (
                  <div className="relative h-32 w-full overflow-hidden">
                    <img
                      src={heroImg}
                      alt={module.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLElement).parentElement!.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] font-mono shrink-0 backdrop-blur-md bg-black/30 text-white border-white/10"
                        )}
                      >
                        {conceptCount} concepts
                      </Badge>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        colors.bg
                      )}
                    >
                      <IconComponent
                        className={cn("w-5 h-5", colors.text)}
                      />
                    </div>
                    {!heroImg && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] font-mono shrink-0",
                          colors.bg,
                          colors.text
                        )}
                      >
                        {conceptCount} concepts
                      </Badge>
                    )}
                  </div>

                  <h3
                    className="font-semibold text-sm text-foreground mb-2 group-hover:text-primary transition-colors"
                    style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
                  >
                    {module.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {module.description}
                  </p>

                  <div className={cn("mt-4 flex items-center gap-1 text-xs font-medium", colors.text)}>
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
