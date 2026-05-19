import { useState } from "react";
import { motion } from "framer-motion";

const kpis = [
  { num: "2,841", label: "Applications", trend: "+18% vs last month", color: "hsl(217 91% 60%)", up: true },
  { num: "743", label: "Enrolled", trend: "+32% conversion", color: "hsl(160 84% 31%)", up: true },
  { num: "94%", label: "Fee Collected", trend: "+6% this week", color: "hsl(263 70% 58%)", up: true },
  { num: "88%", label: "Placed", trend: "+12% YoY", color: "hsl(38 92% 44%)", up: true },
];

const streams = [
  { name: "Engineering", pct: 82, color: "hsl(217 91% 60%)" },
  { name: "Management", pct: 68, color: "hsl(263 70% 58%)" },
  { name: "Design", pct: 54, color: "hsl(160 84% 31%)" },
  { name: "Law", pct: 41, color: "hsl(38 92% 44%)" },
];

const revenue = [
  { name: "Tuition 62%", color: "hsl(217 91% 60%)" },
  { name: "Hostel 20%", color: "hsl(263 70% 58%)" },
  { name: "Exam 10%", color: "hsl(160 84% 31%)" },
  { name: "Other 8%", color: "hsl(38 92% 44%)" },
];

const activity = [
  { name: "Aarav K. — Enrolled", color: "hsl(160 84% 31%)" },
  { name: "Priya S. — Fee Paid", color: "hsl(217 91% 60%)" },
  { name: "Rahul M. — Offer Sent", color: "hsl(263 70% 58%)" },
  { name: "Sneha K. — Counseled", color: "hsl(38 92% 44%)" },
];

const HeroDashboard = () => {
  const [activeTab, setActiveTab] = useState("Daily");

  return (
    <div className="bg-background border border-border rounded-3xl overflow-hidden shadow-panel">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[hsl(var(--slate-100))] bg-[hsl(var(--slate-50))]">
        <span className="font-heading text-[13px] font-bold text-foreground">Institution Overview</span>
        <div className="flex gap-0.5">
          {["Daily", "Weekly", "Monthly"].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`text-[11px] font-semibold px-3 py-1.5 rounded-md transition-colors ${
                activeTab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: "hsl(160 84% 31%)" }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "hsl(160 84% 31%)" }} />
          Live
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[hsl(var(--slate-100))]">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="bg-background p-4 text-center"
          >
            <div className="font-heading text-[22px] font-extrabold tracking-tight" style={{ color: kpi.color }}>
              {kpi.num}
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">{kpi.label}</div>
            <div className="text-[10px] font-bold mt-1" style={{ color: "hsl(160 84% 31%)" }}>
              {kpi.trend}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row - SVG area chart + donut */}
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-px bg-[hsl(var(--slate-100))]">
        <div className="bg-background p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-heading text-xs font-bold text-foreground">Admission Funnel</span>
            <span className="text-[10px] text-muted-foreground">Last 6 months</span>
          </div>
          <svg viewBox="0 0 300 100" className="w-full h-auto">
            <defs>
              <linearGradient id="areaGrad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(217 91% 60%)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(217 91% 60%)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(263 70% 58%)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="hsl(263 70% 58%)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,80 Q50,65 100,50 T200,30 T300,10 L300,100 L0,100Z" fill="url(#areaGrad1)" />
            <path d="M0,80 Q50,65 100,50 T200,30 T300,10" fill="none" stroke="hsl(217 91% 60%)" strokeWidth="2" />
            <path d="M0,92 Q50,85 100,78 T200,65 T300,50 L300,100 L0,100Z" fill="url(#areaGrad2)" />
            <path d="M0,92 Q50,85 100,78 T200,65 T300,50" fill="none" stroke="hsl(263 70% 58%)" strokeWidth="2" />
          </svg>
        </div>
        <div className="bg-background p-4 flex items-center justify-center">
          <div className="flex items-center justify-between mb-3 absolute top-4 left-4 right-4" style={{ position: "relative", width: "100%" }}>
            <span className="font-heading text-xs font-bold text-foreground">Department Split</span>
          </div>
          <svg viewBox="0 0 100 100" width="90" height="90">
            <circle cx="50" cy="50" r="38" fill="none" stroke="hsl(217 91% 60%)" strokeWidth="8" strokeDasharray="90 150" strokeDashoffset="0" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="hsl(263 70% 58%)" strokeWidth="8" strokeDasharray="57 183" strokeDashoffset="-90" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="hsl(160 84% 31%)" strokeWidth="8" strokeDasharray="38 202" strokeDashoffset="-147" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="hsl(38 92% 44%)" strokeWidth="8" strokeDasharray="29 211" strokeDashoffset="-185" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="hsl(192 91% 37%)" strokeWidth="8" strokeDasharray="24 216" strokeDashoffset="-214" />
          </svg>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[hsl(var(--slate-100))]">
        {/* Top Streams */}
        <div className="bg-background p-3.5">
          <div className="font-heading text-[11px] font-bold text-foreground mb-2.5">Top Streams</div>
          {streams.map((s, i) => (
            <div key={i} className="flex items-center gap-2 py-1.5 border-b border-[hsl(var(--slate-50))] last:border-none">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
              <span className="text-[11px] text-muted-foreground flex-1">{s.name}</span>
              <div className="w-[60px] h-[5px] bg-[hsl(var(--slate-100))] rounded-full overflow-hidden flex-shrink-0">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.pct}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + i * 0.15 }}
                  className="h-full rounded-full"
                  style={{ background: s.color }}
                />
              </div>
              <span className="font-heading text-[11px] font-bold text-foreground w-7 text-right">{s.pct}%</span>
            </div>
          ))}
        </div>

        {/* Revenue */}
        <div className="bg-background p-3.5">
          <div className="font-heading text-[11px] font-bold text-foreground mb-2.5">Revenue Breakdown</div>
          <div className="flex items-center gap-3.5">
            <svg viewBox="0 0 80 80" width="70" height="70" className="flex-shrink-0">
              <circle cx="40" cy="40" r="30" fill="none" stroke="hsl(217 91% 60%)" strokeWidth="8" strokeDasharray="117 72" />
              <circle cx="40" cy="40" r="30" fill="none" stroke="hsl(263 70% 58%)" strokeWidth="8" strokeDasharray="37.7 151" strokeDashoffset="-117" />
              <circle cx="40" cy="40" r="30" fill="none" stroke="hsl(160 84% 31%)" strokeWidth="8" strokeDasharray="18.8 170" strokeDashoffset="-154.7" />
              <circle cx="40" cy="40" r="30" fill="none" stroke="hsl(38 92% 44%)" strokeWidth="8" strokeDasharray="15.1 174" strokeDashoffset="-173.5" />
            </svg>
            <div className="flex flex-col gap-1.5 flex-1">
              {revenue.map((r, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                  {r.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="bg-background p-3.5">
          <div className="font-heading text-[11px] font-bold text-foreground mb-2.5">Recent Activity</div>
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-2 py-1.5 border-b border-[hsl(var(--slate-50))] last:border-none">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: a.color }} />
              <span className="text-[11px] text-muted-foreground">{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroDashboard;
