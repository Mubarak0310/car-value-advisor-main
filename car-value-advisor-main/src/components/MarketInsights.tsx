import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingDown, BarChart3 } from "lucide-react";

const priceTrendData = [
  { year: "2018", price: 3195500 },
  { year: "2019", price: 2921600 },
  { year: "2020", price: 2722400 },
  { year: "2021", price: 2830300 },
  { year: "2022", price: 2614500 },
  { year: "2023", price: 2398700 },
  { year: "2024", price: 2174600 },
  { year: "2025", price: 2000300 },
];

const depreciationData = [
  { year: "Year 1", value: 22 },
  { year: "Year 2", value: 15 },
  { year: "Year 3", value: 12 },
  { year: "Year 4", value: 10 },
  { year: "Year 5", value: 8 },
  { year: "Year 6", value: 7 },
  { year: "Year 7", value: 6 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 text-xs">
      <p className="text-muted-foreground">{label}</p>
      <p className="text-primary font-semibold tabular-nums">
        {typeof payload[0].value === "number" && payload[0].value > 100
          ? `₹${payload[0].value.toLocaleString("en-IN")}`
          : `${payload[0].value}%`}
      </p>
    </div>
  );
};

export default function MarketInsights() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingDown size={18} strokeWidth={1.5} className="text-primary" />
          <h3 className="text-sm font-display font-semibold text-foreground">Price Trends by Year</h3>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={priceTrendData}>
            <defs>
              <linearGradient id="violetGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "hsl(260,8%,56%)", fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(260,8%,56%)", fontSize: 11 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="price" stroke="#7c3aed" strokeWidth={2} fill="url(#violetGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={18} strokeWidth={1.5} className="text-primary" />
          <h3 className="text-sm font-display font-semibold text-foreground">Depreciation Analysis</h3>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={depreciationData}>
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "hsl(260,8%,56%)", fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(260,8%,56%)", fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
