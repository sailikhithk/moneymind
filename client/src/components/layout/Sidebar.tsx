import { useState } from "react";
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
  ChevronRight,
  Home,
  Network,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { modules } from "@/data/modules";
import { concepts } from "@/data/concepts";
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

const moduleColorMap: Record<string, string> = {
  emerald: "text-emerald-400",
  blue: "text-blue-400",
  purple: "text-purple-400",
  orange: "text-orange-400",
  red: "text-red-400",
  teal: "text-teal-400",
  indigo: "text-indigo-400",
  gold: "text-yellow-400",
  amber: "text-amber-400",
  slate: "text-slate-400",
};

const moduleBgMap: Record<string, string> = {
  emerald: "bg-emerald-500/10 hover:bg-emerald-500/20",
  blue: "bg-blue-500/10 hover:bg-blue-500/20",
  purple: "bg-purple-500/10 hover:bg-purple-500/20",
  orange: "bg-orange-500/10 hover:bg-orange-500/20",
  red: "bg-red-500/10 hover:bg-red-500/20",
  teal: "bg-teal-500/10 hover:bg-teal-500/20",
  indigo: "bg-indigo-500/10 hover:bg-indigo-500/20",
  gold: "bg-yellow-500/10 hover:bg-yellow-500/20",
  amber: "bg-amber-500/10 hover:bg-amber-500/20",
  slate: "bg-slate-500/10 hover:bg-slate-500/20",
};

const moduleActiveBorderMap: Record<string, string> = {
  emerald: "border-l-emerald-400",
  blue: "border-l-blue-400",
  purple: "border-l-purple-400",
  orange: "border-l-orange-400",
  red: "border-l-red-400",
  teal: "border-l-teal-400",
  indigo: "border-l-indigo-400",
  gold: "border-l-yellow-400",
  amber: "border-l-amber-400",
  slate: "border-l-slate-400",
};

interface SidebarProps {
  onNavigate?: () => void;
}

export function AppSidebar({ onNavigate }: SidebarProps) {
  const [location, navigate] = useLocation();
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  const getActiveConcept = () => {
    const match = location.match(/^\/concept\/(.+)$/);
    return match ? match[1] : null;
  };

  const getActiveModule = () => {
    const match = location.match(/^\/module\/(.+)$/);
    return match ? match[1] : null;
  };

  const activeConcept = getActiveConcept();
  const activeModule = getActiveModule();

  const handleModuleToggle = (moduleId: string) => {
    setOpenModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleConceptClick = (conceptId: string) => {
    navigate(`/concept/${conceptId}`);
    onNavigate?.();
  };

  const handleModuleClick = (moduleId: string) => {
    navigate(`/module/${moduleId}`);
    onNavigate?.();
  };

  const handleHomeClick = () => {
    navigate("/");
    onNavigate?.();
  };

  const handleMindmapClick = () => {
    navigate("/mindmap");
    onNavigate?.();
  };

  return (
    <div className="glass-sidebar flex flex-col h-full w-[280px] shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-label="MoneyMind logo"
          className="shrink-0"
        >
          <rect width="32" height="32" rx="8" fill="hsl(160 70% 45% / 0.15)" />
          <path
            d="M6 24 L6 14 L11 20 L16 10 L21 17 L26 8"
            stroke="hsl(160, 70%, 50%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M6 22 L11 18 L16 12 L21 15 L26 8"
            stroke="hsl(160, 70%, 50%)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="hsl(160, 70%, 50%)"
            fillOpacity="0.1"
          />
          <text
            x="5"
            y="29"
            fontSize="6"
            fontWeight="700"
            fill="hsl(160, 70%, 50%)"
            fontFamily="monospace"
            letterSpacing="0.5"
          >
            MM
          </text>
        </svg>
        <div>
          <div
            className="font-bold text-sm text-foreground"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            MoneyMind
          </div>
          <div className="text-[10px] text-muted-foreground">
            Financial LMS
          </div>
        </div>
      </div>

      {/* Scrollable nav */}
      <div className="flex-1 overflow-y-auto custom-scrollbar py-3 px-2">
        {/* Home */}
        <button
          data-testid="nav-home"
          onClick={handleHomeClick}
          className={cn(
            "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150",
            location === "/"
              ? "bg-primary/15 text-primary font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>Home</span>
        </button>

        {/* Mindmap */}
        <button
          data-testid="nav-mindmap"
          onClick={handleMindmapClick}
          className={cn(
            "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150 mb-2",
            location === "/mindmap"
              ? "bg-primary/15 text-primary font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
          )}
        >
          <Network className="w-4 h-4 shrink-0" />
          <span>Concept Mindmap</span>
        </button>

        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-3 mb-2">
          Modules
        </div>

        {/* Module tree */}
        {modules.map((module) => {
          const IconComponent = moduleIcons[module.icon] ?? Landmark;
          const isModuleActive = activeModule === module.id;
          const isOpen = openModules[module.id] ?? false;
          const conceptsInModule = concepts.filter(
            (c) => c.module === module.id
          );

          return (
            <Collapsible
              key={module.id}
              open={isOpen}
              onOpenChange={() => handleModuleToggle(module.id)}
            >
              <div
                className={cn(
                  "w-full flex items-center rounded-lg transition-all duration-150 group",
                  isModuleActive
                    ? moduleBgMap[module.color] + " " + moduleColorMap[module.color]
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {/* Icon area — click to navigate to module */}
                <button
                  data-testid={`nav-module-${module.id}`}
                  className="flex items-center gap-2.5 px-3 py-2 flex-1 text-left min-w-0"
                  onClick={() => handleModuleClick(module.id)}
                >
                  <div
                    className={cn(
                      "w-5 h-5 rounded flex items-center justify-center shrink-0",
                      moduleBgMap[module.color]
                    )}
                  >
                    <IconComponent
                      className={cn("w-3 h-3", moduleColorMap[module.color])}
                    />
                  </div>
                  <span className="flex-1 text-left truncate text-xs font-medium">
                    {module.title}
                  </span>
                </button>
                {/* Chevron — click to expand */}
                <CollapsibleTrigger asChild>
                  <button
                    data-testid={`nav-module-expand-${module.id}`}
                    className="px-2 py-2 shrink-0"
                  >
                    <ChevronRight
                      className={cn(
                        "w-3.5 h-3.5 shrink-0 transition-transform duration-200 text-muted-foreground",
                        isOpen ? "rotate-90" : ""
                      )}
                    />
                  </button>
                </CollapsibleTrigger>
              </div>

              <CollapsibleContent>
                <div className="ml-3 mt-0.5 mb-1 space-y-0.5">
                  {module.sections.map((section) => (
                    <div key={section.id}>
                      {section.concepts.length > 0 && (
                        <div className="px-3 py-1">
                          <div className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-wide truncate">
                            {section.title}
                          </div>
                          <div className="mt-1 space-y-0.5">
                            {section.concepts.map((conceptId) => {
                              const concept = concepts.find(
                                (c) => c.id === conceptId
                              );
                              if (!concept) return null;
                              const isActive = activeConcept === conceptId;
                              return (
                                <button
                                  key={conceptId}
                                  data-testid={`nav-concept-${conceptId}`}
                                  onClick={() =>
                                    handleConceptClick(conceptId)
                                  }
                                  className={cn(
                                    "w-full text-left px-2 py-1 rounded text-xs transition-all duration-150 border-l-2",
                                    isActive
                                      ? cn(
                                          "text-foreground font-medium bg-white/5",
                                          moduleActiveBorderMap[module.color]
                                        )
                                      : "text-muted-foreground hover:text-foreground hover:bg-white/5 border-l-transparent"
                                  )}
                                >
                                  <span className="truncate block">
                                    {concept.title}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/5">
        <div className="text-[10px] text-muted-foreground text-center">
          83+ concepts · 10 modules
        </div>
      </div>
    </div>
  );
}
