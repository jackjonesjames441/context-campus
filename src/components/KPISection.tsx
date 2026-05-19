import { motion } from "framer-motion";

const kpis = [
  { num: "10L+", label: "Students", change: "Smarter Journeys", changeSub: "every learner empowered", bg: "hsl(214 100% 97%)", border: "hsl(214 95% 87%)", color: "hsl(217 91% 60%)" },
  { num: "500+", label: "Institutions", change: "Trusted Partners", changeSub: "ambitious leaders across India", bg: "hsl(152 81% 96%)", border: "hsl(152 81% 86%)", color: "hsl(160 84% 31%)" },
  { num: "70%", label: "Less Manual Work", change: "More Time", changeSub: "for what truly matters — students", bg: "hsl(270 100% 98%)", border: "hsl(270 80% 88%)", color: "hsl(263 70% 58%)" },
  { num: "3X", label: "Admission Growth", change: "Inquiries → Enrollments", changeSub: "automation that actually converts", bg: "hsl(48 100% 96%)", border: "hsl(48 96% 80%)", color: "hsl(38 92% 44%)" },
];

const KPISection = () => (
  <section className="py-[90px] px-[4%]" id="impact">
    <div className="text-center mb-14">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">Real Impact</motion.div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="section-title">
        Growth You Can Feel.<br />Numbers You Can Trust.
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="section-sub mx-auto">
        Every metric is a story of an institution that chose to lead — and a student who got a better experience because of it.
      </motion.p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
      {kpis.map((kpi, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="rounded-2xl p-6 border relative overflow-hidden"
          style={{ background: kpi.bg, borderColor: kpi.border, color: kpi.color }}
        >
          <div className="font-heading text-[clamp(32px,4vw,44px)] font-black tracking-[-2px] leading-none">{kpi.num}</div>
          <div className="text-[13px] font-semibold mt-2 opacity-75">{kpi.label}</div>
          <div className="flex items-center gap-1.5 mt-2.5 text-xs font-bold">
            <span>{kpi.change}</span>
            <span className="text-[11px] text-muted-foreground font-normal">{kpi.changeSub}</span>
          </div>
          {/* Mini sparkline SVG */}
          <svg viewBox="0 0 120 40" className="w-full h-[50px] mt-4">
            <defs>
              <linearGradient id={`kg${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={kpi.color} stopOpacity="0.2" />
                <stop offset="100%" stopColor={kpi.color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={i === 0 ? "M0,35 Q20,30 40,25 T80,12 T120,5 L120,40 L0,40Z" :
                 i === 1 ? "M0,32 Q30,28 60,20 T120,8 L120,40 L0,40Z" :
                 i === 2 ? "M0,38 Q40,30 60,18 T120,6 L120,40 L0,40Z" :
                 "M0,36 Q30,32 50,24 T90,10 T120,5 L120,40 L0,40Z"}
              fill={`url(#kg${i})`}
            />
            <path
              d={i === 0 ? "M0,35 Q20,30 40,25 T80,12 T120,5" :
                 i === 1 ? "M0,32 Q30,28 60,20 T120,8" :
                 i === 2 ? "M0,38 Q40,30 60,18 T120,6" :
                 "M0,36 Q30,32 50,24 T90,10 T120,5"}
              fill="none" stroke={kpi.color} strokeWidth="1.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  </section>
);

export default KPISection;
