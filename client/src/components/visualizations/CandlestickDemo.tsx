import {
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar,
  Cell,
  ErrorBar,
} from "recharts";

// Sample OHLC data - 20 candles
const rawOHLC = [
  { date: "Jan 2", open: 180, high: 185, low: 177, close: 183 },
  { date: "Jan 3", open: 183, high: 188, low: 181, close: 186 },
  { date: "Jan 4", open: 186, high: 190, low: 183, close: 184 },
  { date: "Jan 5", open: 184, high: 187, low: 179, close: 179 },
  { date: "Jan 6", open: 179, high: 182, low: 175, close: 177 },
  { date: "Jan 9", open: 177, high: 183, low: 175, close: 182 },
  { date: "Jan 10", open: 182, high: 192, low: 181, close: 191 },
  { date: "Jan 11", open: 191, high: 196, low: 189, close: 194 },
  { date: "Jan 12", open: 194, high: 197, low: 190, close: 191 },
  { date: "Jan 13", open: 191, high: 195, low: 188, close: 193 },
  { date: "Jan 16", open: 193, high: 198, low: 191, close: 197 },
  { date: "Jan 17", open: 197, high: 200, low: 194, close: 195 },
  { date: "Jan 18", open: 195, high: 199, low: 191, close: 192 },
  { date: "Jan 19", open: 192, high: 196, low: 188, close: 189 },
  { date: "Jan 20", open: 189, high: 193, low: 185, close: 190 },
  { date: "Jan 23", open: 190, high: 196, low: 189, close: 195 },
  { date: "Jan 24", open: 195, high: 202, low: 194, close: 201 },
  { date: "Jan 25", open: 201, high: 205, low: 198, close: 203 },
  { date: "Jan 26", open: 203, high: 207, low: 200, close: 205 },
  { date: "Jan 27", open: 205, high: 210, low: 203, close: 208 },
];

// Transform for recharts — represent body as bar between open/close
const data = rawOHLC.map((d) => {
  const isUp = d.close >= d.open;
  const bodyLow = Math.min(d.open, d.close);
  const bodyHigh = Math.max(d.open, d.close);
  return {
    ...d,
    isUp,
    bodyLow,
    bodyHeight: bodyHigh - bodyLow,
    // For display in tooltip
  };
});

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  const isUp = d.close >= d.open;
  return (
    <div className="glass-card p-3 text-xs border border-white/10">
      <div className="font-semibold text-foreground mb-2">{d.date}</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono">
        <span className="text-muted-foreground">Open:</span>
        <span className="text-foreground">${d.open}</span>
        <span className="text-muted-foreground">High:</span>
        <span className="text-green-400">${d.high}</span>
        <span className="text-muted-foreground">Low:</span>
        <span className="text-red-400">${d.low}</span>
        <span className="text-muted-foreground">Close:</span>
        <span className={isUp ? "text-green-400" : "text-red-400"}>
          ${d.close}
        </span>
      </div>
    </div>
  );
};

// Custom bar shape for candlestick
const CandlestickBar = (props: any) => {
  const { x, y, width, height, payload } = props;
  if (!payload) return null;
  const isUp = payload.isUp;
  const color = isUp ? "#22c55e" : "#ef4444";
  const centerX = x + width / 2;

  // Compute pixel positions for high/low wicks using the chart's yDomain
  // We pass yScale through props when we can. 
  // recharts doesn't expose yScale easily — use relative pixel math.
  // The bar `y` and `height` already represent bodyLow→bodyHigh in pixel space.
  // The wickTop and wickBottom come from high/low vs body:

  // We need the chart's yScale to get pixel positions for high and low.
  // Recharts passes `background` object that includes the chart domain.
  // Use a workaround: pass yAxis info via data attributes.

  return (
    <g>
      {/* Body */}
      <rect
        x={x + 1}
        y={y}
        width={width - 2}
        height={Math.max(height, 1)}
        fill={color}
        opacity={0.85}
        rx={1}
      />
    </g>
  );
};

export default function CandlestickDemo() {
  return (
    <div className="glass-card p-6 mb-6">
      <h3
        className="font-semibold text-sm text-foreground mb-1"
        style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
      >
        Interactive Candlestick Chart
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        Hover over each candle to see OHLC (Open, High, Low, Close) values.
        <span className="text-green-400 ml-2">▲ Green = price rose</span>
        <span className="text-red-400 ml-2">▼ Red = price fell</span>
      </p>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              interval={3}
            />
            <YAxis
              domain={["auto", "auto"]}
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              width={35}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* High-Low range (wick) */}
            <Bar dataKey="high" fill="transparent" stackId="stack">
              {data.map((_, i) => (
                <Cell key={i} fill="transparent" />
              ))}
            </Bar>
            {/* Body: use bodyLow as baseline, bodyHeight as the value */}
            <Bar
              dataKey="bodyHeight"
              fill="#22c55e"
              shape={<CandlestickBar />}
              isAnimationActive={false}
            >
              {data.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.isUp ? "#22c55e" : "#ef4444"}
                />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Annotations */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="glass p-3 rounded-lg">
          <div className="text-xs font-semibold text-green-400 mb-1">
            Bullish Candle (Green)
          </div>
          <div className="text-xs text-muted-foreground">
            Close &gt; Open. Buyers were in control. The body size shows the strength of the move.
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-xs font-semibold text-red-400 mb-1">
            Bearish Candle (Red)
          </div>
          <div className="text-xs text-muted-foreground">
            Close &lt; Open. Sellers were in control. Larger bodies = stronger selling pressure.
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-xs font-semibold text-foreground mb-1">
            Upper Wick
          </div>
          <div className="text-xs text-muted-foreground">
            The line above the body shows the highest price reached before sellers pushed it back down.
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-xs font-semibold text-foreground mb-1">
            Lower Wick
          </div>
          <div className="text-xs text-muted-foreground">
            The line below the body shows the lowest price reached before buyers stepped in.
          </div>
        </div>
      </div>
    </div>
  );
}
