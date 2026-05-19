import { motion } from "framer-motion";
import { FileText, Activity, Clock, DollarSign, BookOpen, Briefcase, BarChart3, Network } from "lucide-react";

const modules = [
  {
    icon: FileText,
    title: "Admission Management",
    desc: "Smart pipeline from inquiry to enrollment. Convert 3x more leads with AI-prioritized follow-ups.",
    stat: "Avg. 54% conversion rate",
    iconBg: "hsl(214 100% 97%)",
    iconColor: "hsl(217 91% 60%)",
    statBg: "hsl(214 100% 97%)",
    statColor: "hsl(217 91% 60%)",
  },
  {
    icon: Activity,
    title: "Lead and CRM System",
    desc: "Nurture every lead with automated workflows, smart scoring, and multi-channel outreach.",
    stat: "4x faster lead response",
    iconBg: "hsl(270 100% 98%)",
    iconColor: "hsl(263 70% 58%)",
    statBg: "hsl(270 100% 98%)",
    statColor: "hsl(263 70% 58%)",
  },
  {
    icon: Clock,
    title: "Student Lifecycle Tracking",
    desc: "Real-time monitoring from day one to graduation — attendance, grades, wellbeing alerts.",
    stat: "87% retention improvement",
    iconBg: "hsl(152 81% 96%)",
    iconColor: "hsl(160 84% 31%)",
    statBg: "hsl(152 81% 96%)",
    statColor: "hsl(160 84% 31%)",
  },
  {
    icon: DollarSign,
    title: "Fee and Finance Management",
    desc: "Automate billing, reconciliation, and reporting. Achieve 94%+ collection without manual follow-up.",
    stat: "94% fee collection rate",
    iconBg: "hsl(48 100% 96%)",
    iconColor: "hsl(38 92% 44%)",
    statBg: "hsl(48 100% 96%)",
    statColor: "hsl(38 92% 44%)",
  },
  {
    icon: BookOpen,
    title: "Learning and LMS Integration",
    desc: "Deliver content, track completion, and run assessments within the same student dashboard.",
    stat: "Integrated with 20+ LMS",
    iconBg: "hsl(183 100% 96%)",
    iconColor: "hsl(192 91% 37%)",
    statBg: "hsl(183 100% 96%)",
    statColor: "hsl(192 91% 37%)",
  },
  {
    icon: Briefcase,
    title: "Placement and Career Tracking",
    desc: "Connect students with recruiters, track offers, and measure outcomes with employer dashboards.",
    stat: "88% placement success",
    iconBg: "hsl(20 100% 95%)",
    iconColor: "hsl(20 90% 48%)",
    statBg: "hsl(20 100% 95%)",
    statColor: "hsl(20 90% 48%)",
  },
  {
    icon: Network,
    title: "Alumni & Community Network",
    desc: "Connect alumni, students, and mentors through events, networking, mentorship, and engagement tools.",
    stat: "10K+ active alumni",
    iconBg: "hsl(270 100% 98%)",
    iconColor: "hsl(263 70% 58%)",
    statBg: "hsl(270 100% 98%)",
    statColor: "hsl(263 70% 58%)",
  },
  {
    icon: BarChart3,
    title: "Analytics and Reports",
    desc: "Power BI-level dashboards built in. Custom reports, predictive analytics, and board-ready insights.",
    stat: "50+ pre-built report types",
    iconBg: "hsl(270 100% 98%)",
    iconColor: "hsl(263 70% 58%)",
    statBg: "hsl(270 100% 98%)",
    statColor: "hsl(263 70% 58%)",
  },
];

const ModulesSection = () => (
  <section className="py-[90px] px-[4%] bg-[hsl(var(--slate-50))]" id="modules">
    <div className="text-center mb-14">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">One Connected Ecosystem</motion.div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="section-title">
        Eight intelligent modules.<br />One connected ecosystem.
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="section-sub mx-auto">
        Every module talks to every other — in real time. No silos. No friction. Just growth.
      </motion.p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[18px] max-w-7xl mx-auto">
      {modules.map((mod, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 4) * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-background border border-border rounded-2xl p-6 cursor-default transition-shadow hover:shadow-xl hover:border-[hsl(var(--blue-muted))] relative overflow-hidden group"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[hsl(217_91%_60%/0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: mod.iconBg }}>
              <mod.icon size={22} style={{ color: mod.iconColor }} />
            </div>
            <h3 className="font-heading text-[15px] font-bold text-foreground mb-2">{mod.title}</h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed">{mod.desc}</p>
            <span
              className="inline-flex items-center gap-1 mt-3.5 text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{ background: mod.statBg, color: mod.statColor }}
            >
              {mod.stat}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ModulesSection;
