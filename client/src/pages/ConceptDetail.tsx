import { useState } from "react";
import { useParams, useLocation } from "wouter";
import {
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ImageOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { concepts } from "@/data/concepts";
import { moduleMap } from "@/data/modules";
import { conceptImages } from "@/data/conceptImages";
import { cn } from "@/lib/utils";
import VisualizationRouter from "@/components/visualizations/VisualizationRouter";

const moduleColorMap: Record<
  string,
  { text: string; bg: string; border: string; leftBorder: string }
> = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    leftBorder: "border-l-emerald-400",
  },
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-500/15",
    border: "border-blue-500/30",
    leftBorder: "border-l-blue-400",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500/15",
    border: "border-purple-500/30",
    leftBorder: "border-l-purple-400",
  },
  orange: {
    text: "text-orange-400",
    bg: "bg-orange-500/15",
    border: "border-orange-500/30",
    leftBorder: "border-l-orange-400",
  },
  red: {
    text: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/30",
    leftBorder: "border-l-red-400",
  },
  teal: {
    text: "text-teal-400",
    bg: "bg-teal-500/15",
    border: "border-teal-500/30",
    leftBorder: "border-l-teal-400",
  },
  indigo: {
    text: "text-indigo-400",
    bg: "bg-indigo-500/15",
    border: "border-indigo-500/30",
    leftBorder: "border-l-indigo-400",
  },
  gold: {
    text: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/30",
    leftBorder: "border-l-yellow-400",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/30",
    leftBorder: "border-l-amber-400",
  },
  slate: {
    text: "text-slate-400",
    bg: "bg-slate-500/15",
    border: "border-slate-500/30",
    leftBorder: "border-l-slate-400",
  },
};

const difficultyColors: Record<string, string> = {
  beginner: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  intermediate: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  advanced: "text-red-400 bg-red-500/10 border-red-500/20",
};

const marketLabel: Record<string, string> = {
  us: "🇺🇸 US Market",
  india: "🇮🇳 India Market",
  both: "🌐 US & India",
};

export default function ConceptDetail() {
  const params = useParams<{ conceptId: string }>();
  const [, navigate] = useLocation();

  const [imgError, setImgError] = useState(false);

  const concept = concepts.find((c) => c.id === params.conceptId);

  if (!concept) {
    return (
      <div className="px-6 py-8 text-center text-muted-foreground">
        Concept not found.
      </div>
    );
  }

  const module = moduleMap[concept.module];
  const imageUrl = conceptImages[concept.id];
  const colors = moduleColorMap[module?.color ?? "slate"] ?? moduleColorMap.slate;

  // Get the ordered list of concepts in this module
  const moduleConcepts = concepts.filter((c) => c.module === concept.module);
  const currentIndex = moduleConcepts.findIndex((c) => c.id === concept.id);
  const prevConcept = currentIndex > 0 ? moduleConcepts[currentIndex - 1] : null;
  const nextConcept =
    currentIndex < moduleConcepts.length - 1
      ? moduleConcepts[currentIndex + 1]
      : null;

  // Related concepts
  const relatedConcepts = concept.relatedConcepts
    .map((id) => concepts.find((c) => c.id === id))
    .filter(Boolean) as typeof concepts;

  // Render content paragraphs
  const paragraphs = concept.content
    .split("\n\n")
    .filter((p) => p.trim().length > 0);

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1 text-xs text-muted-foreground mb-6"
        data-testid="breadcrumb"
      >
        <button
          onClick={() => navigate("/")}
          className="hover:text-foreground transition-colors"
          data-testid="breadcrumb-home"
        >
          Home
        </button>
        <ChevronRight className="w-3 h-3" />
        <button
          onClick={() => navigate(`/module/${concept.module}`)}
          className={cn("hover:text-foreground transition-colors", colors.text)}
          data-testid="breadcrumb-module"
        >
          {module?.title ?? concept.module}
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-medium truncate">{concept.title}</span>
      </nav>

      {/* Hero image */}
      {imageUrl && !imgError && (
        <div
          className="relative rounded-2xl overflow-hidden mb-6 glass-card"
          data-testid="concept-hero-image"
        >
          <img
            src={imageUrl}
            alt={concept.title}
            className="w-full h-48 sm:h-56 object-cover"
            loading="eager"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white/70 text-xs font-medium line-clamp-1">
              {concept.oneLiner}
            </p>
          </div>
        </div>
      )}

      {/* Concept header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge
            className={cn(
              "text-xs border capitalize",
              difficultyColors[concept.difficulty]
            )}
            variant="secondary"
          >
            {concept.difficulty}
          </Badge>
          <Badge variant="secondary" className="text-xs border">
            {marketLabel[concept.market]}
          </Badge>
          {module && (
            <Badge
              className={cn("text-xs border", colors.bg, colors.text, colors.border)}
              variant="secondary"
            >
              {module.title}
            </Badge>
          )}
        </div>

        <h1
          className="text-xl font-bold text-foreground mb-3"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          data-testid="concept-title"
        >
          {concept.title}
        </h1>

        {/* One-liner definition */}
        <div
          className={cn(
            "glass-card p-4 border-l-4 mb-6",
            colors.leftBorder
          )}
          data-testid="concept-one-liner"
        >
          <p className={cn("text-sm font-medium", colors.text)}>
            {concept.oneLiner}
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="glass-card p-6 mb-6">
        <h2
          className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          Overview
        </h2>
        <div className="space-y-4">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="text-sm text-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Visualization (if applicable) */}
      <VisualizationRouter conceptId={concept.id} />

      {/* Key Takeaways */}
      <div className="glass-card p-6 mb-6">
        <h2
          className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          Key Takeaways
        </h2>
        <div className="space-y-3">
          {concept.keyTakeaways.map((takeaway, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle
                className={cn("w-4 h-4 shrink-0 mt-0.5", colors.text)}
              />
              <p className="text-sm text-foreground leading-relaxed">
                {takeaway}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Concepts */}
      {relatedConcepts.length > 0 && (
        <div className="mb-8">
          <h2
            className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            Related Concepts
          </h2>
          <div className="flex gap-2 flex-wrap">
            {relatedConcepts.map((related) => {
              const relModule = moduleMap[related.module];
              const relColors =
                moduleColorMap[relModule?.color ?? "slate"] ??
                moduleColorMap.slate;
              return (
                <button
                  key={related.id}
                  data-testid={`related-concept-${related.id}`}
                  onClick={() => navigate(`/concept/${related.id}`)}
                  className={cn(
                    "glass-card-hover px-3 py-2 text-left cursor-pointer",
                    "flex flex-col gap-0.5 min-w-[140px]"
                  )}
                >
                  <span
                    className={cn("text-xs font-medium", relColors.text)}
                  >
                    {related.title}
                  </span>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">
                    {related.oneLiner}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Prev / Next navigation */}
      <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
        {prevConcept ? (
          <button
            data-testid="button-prev-concept"
            onClick={() => navigate(`/concept/${prevConcept.id}`)}
            className="glass-card-hover p-3 flex items-center gap-2 text-left flex-1 max-w-xs"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Previous
              </div>
              <div className="text-xs font-medium text-foreground truncate">
                {prevConcept.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextConcept ? (
          <button
            data-testid="button-next-concept"
            onClick={() => navigate(`/concept/${nextConcept.id}`)}
            className="glass-card-hover p-3 flex items-center gap-2 text-right flex-1 max-w-xs justify-end ml-auto"
          >
            <div className="min-w-0">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider text-right">
                Next
              </div>
              <div className="text-xs font-medium text-foreground truncate">
                {nextConcept.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 text-muted-foreground" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
