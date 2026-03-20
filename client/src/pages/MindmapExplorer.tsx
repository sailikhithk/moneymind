import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "wouter";
import * as d3 from "d3";
import { Search, X, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { concepts } from "@/data/concepts";
import { relations } from "@/data/relations";
import { moduleMap } from "@/data/modules";
import { cn } from "@/lib/utils";

const moduleColorHex: Record<string, string> = {
  emerald: "#34d399",
  blue: "#60a5fa",
  purple: "#a78bfa",
  orange: "#fb923c",
  red: "#f87171",
  teal: "#2dd4bf",
  indigo: "#818cf8",
  gold: "#fbbf24",
  amber: "#f59e0b",
  slate: "#94a3b8",
};

interface TooltipState {
  x: number;
  y: number;
  conceptId: string;
}

export default function MindmapExplorer() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const simulationRef = useRef<d3.Simulation<any, any> | null>(null);
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  // Build node connection counts
  const connectionCounts = useCallback(() => {
    const counts: Record<string, number> = {};
    relations.forEach((r) => {
      counts[r.source] = (counts[r.source] || 0) + 1;
      counts[r.target] = (counts[r.target] || 0) + 1;
    });
    return counts;
  }, []);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const counts = connectionCounts();

    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    // Main group for zoom/pan
    const g = svg.append("g");

    // Zoom behavior
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 3])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);
    zoomRef.current = zoom;

    // Initial transform — center
    svg.call(
      zoom.transform,
      d3.zoomIdentity.translate(width / 2, height / 2).scale(0.7)
    );

    // Prepare nodes & links
    const nodes = concepts.map((c) => ({
      id: c.id,
      title: c.title,
      module: c.module,
      difficulty: c.difficulty,
      connections: counts[c.id] || 1,
    }));

    const links = relations
      .filter(
        (r) =>
          nodes.some((n) => n.id === r.source) &&
          nodes.some((n) => n.id === r.target)
      )
      .map((r) => ({
        source: r.source,
        target: r.target,
        type: r.type,
        label: r.label,
      }));

    // Node radius by connection count
    const radiusScale = d3.scaleSqrt().domain([1, 12]).range([5, 16]);

    // Link color by type
    const linkColor: Record<string, string> = {
      prerequisite: "rgba(96, 165, 250, 0.5)",
      related: "rgba(148, 163, 184, 0.3)",
      comparison: "rgba(251, 191, 36, 0.4)",
      child: "rgba(52, 211, 153, 0.4)",
      opposite: "rgba(248, 113, 113, 0.4)",
    };

    // Force simulation
    const simulation = d3
      .forceSimulation(nodes as any)
      .force(
        "link",
        d3
          .forceLink(links as any)
          .id((d: any) => d.id)
          .distance(80)
          .strength(0.3)
      )
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(0, 0))
      .force(
        "collide",
        d3.forceCollide().radius((d: any) => radiusScale(d.connections) + 8)
      )
      .force("x", d3.forceX(0).strength(0.05))
      .force("y", d3.forceY(0).strength(0.05));

    simulationRef.current = simulation;

    // Draw links
    const link = g
      .append("g")
      .attr("class", "links")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", (d: any) => linkColor[d.type] ?? "rgba(148,163,184,0.2)")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", (d: any) =>
        d.type === "prerequisite" ? "4 2" : "none"
      );

    // Draw nodes
    const node = g
      .append("g")
      .attr("class", "nodes")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("class", "node")
      .style("cursor", "pointer")
      .call(
        d3
          .drag<SVGGElement, any>()
          .on("start", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d: any) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d: any) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          }) as any
      );

    // Node circles
    node
      .append("circle")
      .attr("r", (d: any) => radiusScale(d.connections))
      .attr("fill", (d: any) => {
        const mod = moduleMap[d.module];
        return mod ? moduleColorHex[mod.color] ?? "#94a3b8" : "#94a3b8";
      })
      .attr("fill-opacity", 0.8)
      .attr("stroke", (d: any) => {
        const mod = moduleMap[d.module];
        return mod ? moduleColorHex[mod.color] ?? "#94a3b8" : "#94a3b8";
      })
      .attr("stroke-width", 1.5)
      .attr("stroke-opacity", 0.6);

    // Node labels
    node
      .append("text")
      .text((d: any) => {
        const words = d.title.split(" ");
        return words.length > 4
          ? words.slice(0, 4).join(" ") + "…"
          : d.title;
      })
      .attr("text-anchor", "middle")
      .attr("dy", (d: any) => radiusScale(d.connections) + 10)
      .attr("font-size", "8px")
      .attr("fill", "rgba(255,255,255,0.7)")
      .attr("pointer-events", "none");

    // Click to show tooltip
    node.on("click", (event, d: any) => {
      event.stopPropagation();
      const [px, py] = d3.pointer(event, svgRef.current);
      setTooltip({ x: px, y: py, conceptId: d.id });
      setHighlightedId(d.id);
    });

    // Click on svg background to close tooltip
    svg.on("click", () => {
      setTooltip(null);
      setHighlightedId(null);
    });

    // Tick
    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [connectionCounts]);

  // Search/highlight
  useEffect(() => {
    if (!svgRef.current) return;
    const q = searchQuery.trim().toLowerCase();

    d3.select(svgRef.current)
      .selectAll(".node circle")
      .attr("opacity", (d: any) => {
        if (!q) return 1;
        return d.title.toLowerCase().includes(q) ||
          (moduleMap[d.module]?.title ?? "").toLowerCase().includes(q)
          ? 1
          : 0.15;
      });

    d3.select(svgRef.current)
      .selectAll(".node text")
      .attr("opacity", (d: any) => {
        if (!q) return 0.7;
        return d.title.toLowerCase().includes(q) ? 1 : 0.1;
      });

    // Pan to first match
    if (q && simulationRef.current) {
      const match = (d3
        .select(svgRef.current)
        .selectAll<SVGGElement, any>(".node")
        .data() as any[]).find((d) =>
        d.title.toLowerCase().includes(q)
      );
      if (match && zoomRef.current && svgRef.current) {
        const container = containerRef.current;
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        d3.select(svgRef.current)
          .transition()
          .duration(600)
          .call(
            zoomRef.current.transform as any,
            d3.zoomIdentity
              .translate(w / 2 - match.x * 1.2, h / 2 - match.y * 1.2)
              .scale(1.2)
          );
      }
    }
  }, [searchQuery]);

  const tooltipConcept = tooltip
    ? concepts.find((c) => c.id === tooltip.conceptId)
    : null;
  const tooltipModule = tooltipConcept
    ? moduleMap[tooltipConcept.module]
    : null;
  const tooltipColor = tooltipModule
    ? moduleColorHex[tooltipModule.color] ?? "#94a3b8"
    : "#94a3b8";

  const handleZoom = (direction: "in" | "out") => {
    if (!svgRef.current || !zoomRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(300)
      .call(
        direction === "in"
          ? zoomRef.current.scaleBy
          : zoomRef.current.scaleBy,
        direction === "in" ? 1.4 : 0.7
      );
  };

  const handleReset = () => {
    if (!svgRef.current || !zoomRef.current || !containerRef.current) return;
    const w = containerRef.current.clientWidth;
    const h = containerRef.current.clientHeight;
    d3.select(svgRef.current)
      .transition()
      .duration(400)
      .call(
        zoomRef.current.transform as any,
        d3.zoomIdentity.translate(w / 2, h / 2).scale(0.7)
      );
  };

  // Module legend
  const legendModules = Object.values(moduleMap);

  return (
    <div className="flex flex-col h-full" style={{ height: "calc(100vh - 57px)" }}>
      {/* Top controls */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 border-b border-white/5 bg-background/40 backdrop-blur-sm shrink-0">
        <h1
          className="text-sm font-semibold text-foreground"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          data-testid="mindmap-title"
        >
          Concept Mindmap
        </h1>
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            data-testid="input-mindmap-search"
            type="search"
            placeholder="Search to highlight..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input w-full pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-clear-search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        <div className="flex gap-1 ml-auto">
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7"
            onClick={() => handleZoom("in")}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7"
            onClick={() => handleZoom("out")}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7"
            onClick={handleReset}
            data-testid="button-reset-zoom"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="relative flex-1 overflow-hidden bg-background/20"
        data-testid="mindmap-canvas"
      >
        <svg ref={svgRef} className="w-full h-full" />

        {/* Tooltip */}
        {tooltip && tooltipConcept && (
          <div
            className="absolute z-50 glass-card border border-white/10 p-4 w-64 pointer-events-none"
            style={{
              left: Math.min(tooltip.x + 12, (containerRef.current?.clientWidth ?? 600) - 280),
              top: Math.min(tooltip.y + 12, (containerRef.current?.clientHeight ?? 400) - 160),
            }}
            data-testid="mindmap-tooltip"
          >
            <div
              className="font-semibold text-sm text-foreground mb-1 leading-tight"
              style={{ color: tooltipColor }}
            >
              {tooltipConcept.title}
            </div>
            <div className="text-xs text-muted-foreground mb-2 line-clamp-2">
              {tooltipConcept.oneLiner}
            </div>
            <div className="flex items-center justify-between">
              <span
                className="text-[10px] font-medium capitalize"
                style={{ color: tooltipColor }}
              >
                {tooltipModule?.title}
              </span>
              <button
                data-testid={`mindmap-view-${tooltipConcept.id}`}
                onClick={() => navigate(`/concept/${tooltipConcept.id}`)}
                className="text-[10px] font-medium text-primary hover:underline pointer-events-auto"
              >
                View Details →
              </button>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 glass-card p-3 max-w-xs">
          <div className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Modules
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {legendModules.map((mod) => (
              <div key={mod.id} className="flex items-center gap-1">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: moduleColorHex[mod.color] ?? "#94a3b8",
                  }}
                />
                <span className="text-[9px] text-muted-foreground truncate max-w-[80px]">
                  {mod.title.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-white/5 text-[9px] text-muted-foreground space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-0 border-t-2 border-dashed border-blue-400/50" />
              <span>prerequisite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0 border-t border-yellow-400/50" />
              <span>comparison</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0 border-t border-emerald-400/50" />
              <span>child</span>
            </div>
          </div>
        </div>

        {/* Help hint */}
        <div className="absolute top-3 right-4 text-[10px] text-muted-foreground">
          Click a node · Drag to rearrange · Scroll to zoom
        </div>
      </div>
    </div>
  );
}
