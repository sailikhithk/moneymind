import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { cn } from "@/lib/utils";

type OptionType = "call" | "put";
type Position = "long" | "short";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const pnl = payload[0]?.value ?? 0;
  return (
    <div className="glass-card p-3 text-xs border border-white/10">
      <div className="font-mono text-muted-foreground mb-1">
        Stock @ ${Number(label).toFixed(0)}
      </div>
      <div
        className={cn(
          "font-mono font-semibold",
          pnl >= 0 ? "text-green-400" : "text-red-400"
        )}
      >
        P&amp;L: {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
      </div>
    </div>
  );
};

export default function OptionsPayoff() {
  const [optionType, setOptionType] = useState<OptionType>("call");
  const [position, setPosition] = useState<Position>("long");
  const [strikePrice, setStrikePrice] = useState(100);
  const [premium, setPremium] = useState(5);

  const chartData = useMemo(() => {
    const points = [];
    const start = Math.max(strikePrice - 40, 1);
    const end = strikePrice + 40;

    for (let price = start; price <= end; price += 1) {
      let pnl = 0;

      if (optionType === "call") {
        const intrinsic = Math.max(0, price - strikePrice);
        pnl = position === "long"
          ? intrinsic - premium
          : premium - intrinsic;
      } else {
        const intrinsic = Math.max(0, strikePrice - price);
        pnl = position === "long"
          ? intrinsic - premium
          : premium - intrinsic;
      }

      points.push({ price, pnl: parseFloat(pnl.toFixed(2)) });
    }
    return points;
  }, [optionType, position, strikePrice, premium]);

  const breakevenPrice = useMemo(() => {
    if (optionType === "call") {
      return position === "long"
        ? strikePrice + premium
        : strikePrice + premium;
    } else {
      return position === "long"
        ? strikePrice - premium
        : strikePrice - premium;
    }
  }, [optionType, position, strikePrice, premium]);

  const maxProfit = useMemo(() => {
    if (position === "long") {
      if (optionType === "call") return "Unlimited (stock rises above breakeven)";
      return `$${(strikePrice - premium).toFixed(2)} (stock goes to zero)`;
    } else {
      return `$${premium.toFixed(2)} (premium collected)`;
    }
  }, [optionType, position, strikePrice, premium]);

  const maxLoss = useMemo(() => {
    if (position === "long") {
      return `$${premium.toFixed(2)} (premium paid)`;
    } else {
      if (optionType === "call") return "Unlimited (stock rises)";
      return `$${(strikePrice - premium).toFixed(2)} (stock goes to zero)`;
    }
  }, [optionType, position, strikePrice, premium]);

  return (
    <div className="glass-card p-6 mb-6">
      <h3
        className="font-semibold text-sm text-foreground mb-1"
        style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
      >
        Options P&amp;L Calculator
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        Visualize the profit/loss profile of an options position at expiry.
      </p>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Option Type
          </label>
          <div className="flex gap-2">
            {(["call", "put"] as OptionType[]).map((t) => (
              <button
                key={t}
                data-testid={`options-type-${t}`}
                onClick={() => setOptionType(t)}
                className={cn(
                  "flex-1 px-3 py-1.5 rounded text-xs font-medium border transition-all",
                  optionType === t
                    ? "bg-primary/20 text-primary border-primary/40"
                    : "bg-transparent text-muted-foreground border-white/10 hover:bg-white/5"
                )}
              >
                {t === "call" ? "📈 Call" : "📉 Put"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Position
          </label>
          <div className="flex gap-2">
            {(["long", "short"] as Position[]).map((p) => (
              <button
                key={p}
                data-testid={`options-position-${p}`}
                onClick={() => setPosition(p)}
                className={cn(
                  "flex-1 px-3 py-1.5 rounded text-xs font-medium border transition-all capitalize",
                  position === p
                    ? "bg-primary/20 text-primary border-primary/40"
                    : "bg-transparent text-muted-foreground border-white/10 hover:bg-white/5"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Strike Price: <span className="font-mono text-foreground">${strikePrice}</span>
          </label>
          <input
            data-testid="input-strike-price"
            type="range"
            min={50}
            max={200}
            step={5}
            value={strikePrice}
            onChange={(e) => setStrikePrice(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Premium: <span className="font-mono text-foreground">${premium}</span>
          </label>
          <input
            data-testid="input-premium"
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={premium}
            onChange={(e) => setPremium(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="lossGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="price"
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v}`}
              interval={9}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              width={40}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" strokeWidth={1} />
            <ReferenceLine
              x={breakevenPrice}
              stroke="hsl(var(--primary))"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: `BE $${breakevenPrice}`,
                position: "top",
                fill: "hsl(var(--primary))",
                fontSize: 9,
              }}
            />
            <Area
              type="monotone"
              dataKey="pnl"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              fill="url(#profitGradient)"
              fillOpacity={1}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Breakeven
          </div>
          <div className="font-mono text-sm text-primary font-semibold">
            ${breakevenPrice}
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Max Profit
          </div>
          <div className="text-xs text-green-400 font-medium">{maxProfit}</div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Max Loss
          </div>
          <div className="text-xs text-red-400 font-medium">{maxLoss}</div>
        </div>
      </div>
    </div>
  );
}
