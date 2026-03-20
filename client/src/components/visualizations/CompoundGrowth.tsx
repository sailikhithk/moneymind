import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) => {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const principal = payload.find((p: any) => p.dataKey === "principal")?.value ?? 0;
  const interest = payload.find((p: any) => p.dataKey === "interest")?.value ?? 0;
  const total = principal + interest;
  return (
    <div className="glass-card p-3 text-xs border border-white/10">
      <div className="font-semibold text-foreground mb-2">Year {label}</div>
      <div className="space-y-1 font-mono">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Principal:</span>
          <span className="text-blue-400">{formatCurrency(principal)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Interest:</span>
          <span className="text-emerald-400">{formatCurrency(interest)}</span>
        </div>
        <div className="flex justify-between gap-4 border-t border-white/10 pt-1">
          <span className="text-foreground font-semibold">Total:</span>
          <span className="text-primary font-semibold">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default function CompoundGrowth() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [years, setYears] = useState(20);
  const [annualReturn, setAnnualReturn] = useState(10);

  const { chartData, finalValue, totalPrincipal, totalInterest } =
    useMemo(() => {
      const data = [];
      let balance = initialInvestment;
      const monthlyRate = annualReturn / 100 / 12;

      for (let year = 0; year <= years; year++) {
        if (year === 0) {
          const principal = initialInvestment;
          data.push({
            year,
            principal,
            interest: 0,
            total: principal,
          });
          continue;
        }

        // Calculate balance after 12 more months
        for (let m = 0; m < 12; m++) {
          balance = balance * (1 + monthlyRate) + monthlyContribution;
        }

        const totalContributed = initialInvestment + monthlyContribution * 12 * year;
        const interestEarned = balance - totalContributed;

        data.push({
          year,
          principal: Math.round(totalContributed),
          interest: Math.round(Math.max(0, interestEarned)),
          total: Math.round(balance),
        });
      }

      const finalRow = data[data.length - 1];
      return {
        chartData: data,
        finalValue: finalRow.total,
        totalPrincipal: finalRow.principal,
        totalInterest: finalRow.interest,
      };
    }, [initialInvestment, monthlyContribution, years, annualReturn]);

  return (
    <div className="glass-card p-6 mb-6">
      <h3
        className="font-semibold text-sm text-foreground mb-1"
        style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
      >
        Compound Growth Calculator
      </h3>
      <p className="text-xs text-muted-foreground mb-5">
        See how your money grows over time with compounding returns.
      </p>

      {/* Final value hero */}
      <div className="text-center mb-5 p-4 glass rounded-xl">
        <div className="text-xs text-muted-foreground mb-1">
          Final Portfolio Value
        </div>
        <div
          className="text-xl font-bold font-mono text-primary"
          data-testid="compound-final-value"
        >
          {formatCurrency(finalValue)}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          after {years} years
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Initial Investment:{" "}
            <span className="font-mono text-foreground">
              {formatCurrency(initialInvestment)}
            </span>
          </label>
          <input
            data-testid="input-initial-investment"
            type="range"
            min={1000}
            max={100000}
            step={1000}
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Monthly Contribution:{" "}
            <span className="font-mono text-foreground">
              {formatCurrency(monthlyContribution)}
            </span>
          </label>
          <input
            data-testid="input-monthly-contribution"
            type="range"
            min={0}
            max={5000}
            step={100}
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Years: <span className="font-mono text-foreground">{years} yrs</span>
          </label>
          <input
            data-testid="input-years"
            type="range"
            min={1}
            max={40}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground block mb-1">
            Annual Return:{" "}
            <span className="font-mono text-foreground">{annualReturn}%</span>
          </label>
          <input
            data-testid="input-annual-return"
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="principalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="interestGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `Y${v}`}
              interval={Math.floor(years / 5)}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              tickLine={false}
              axisLine={false}
              width={50}
              tickFormatter={formatCurrency}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="principal"
              stackId="1"
              stroke="#3b82f6"
              strokeWidth={1.5}
              fill="url(#principalGrad)"
              name="Principal"
            />
            <Area
              type="monotone"
              dataKey="interest"
              stackId="1"
              stroke="#22c55e"
              strokeWidth={1.5}
              fill="url(#interestGrad)"
              name="Interest Earned"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Total Invested
          </div>
          <div className="font-mono text-sm text-blue-400 font-semibold">
            {formatCurrency(totalPrincipal)}
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Interest Earned
          </div>
          <div className="font-mono text-sm text-emerald-400 font-semibold">
            {formatCurrency(totalInterest)}
          </div>
        </div>
        <div className="glass p-3 rounded-lg">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
            Growth Multiple
          </div>
          <div className="font-mono text-sm text-primary font-semibold">
            {totalPrincipal > 0
              ? `${(finalValue / totalPrincipal).toFixed(1)}×`
              : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
