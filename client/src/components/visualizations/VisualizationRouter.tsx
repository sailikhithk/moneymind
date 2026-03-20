import { lazy, Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const CandlestickDemo = lazy(() => import("./CandlestickDemo"));
const OptionsPayoff = lazy(() => import("./OptionsPayoff"));
const CompoundGrowth = lazy(() => import("./CompoundGrowth"));

// Map concept IDs to their visualization components
const visualizationMap: Record<string, React.ElementType> = {
  // Candlestick concepts
  "candlestick-basics": CandlestickDemo,
  "candlestick-patterns": CandlestickDemo,
  "doji": CandlestickDemo,
  "hammer": CandlestickDemo,
  "engulfing": CandlestickDemo,

  // Options concepts
  "options-basics": OptionsPayoff,
  "call-options": OptionsPayoff,
  "put-options": OptionsPayoff,
  "strike-price-premium": OptionsPayoff,
  "covered-call": OptionsPayoff,
  "iron-condor": OptionsPayoff,
  "nifty-options": OptionsPayoff,

  // Compound growth concepts
  "mutual-funds": CompoundGrowth,
  "sip": CompoundGrowth,
  "index-investing": CompoundGrowth,
  "etfs": CompoundGrowth,
  "fire-movement": CompoundGrowth,
  "401k": CompoundGrowth,
  "roth-ira": CompoundGrowth,
};

interface VisualizationRouterProps {
  conceptId: string;
}

export default function VisualizationRouter({ conceptId }: VisualizationRouterProps) {
  const Component = visualizationMap[conceptId];

  if (!Component) return null;

  return (
    <Suspense
      fallback={
        <div className="glass-card p-6 mb-6">
          <Skeleton className="h-48 w-full" />
        </div>
      }
    >
      <Component />
    </Suspense>
  );
}
