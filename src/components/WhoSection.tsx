import { motion } from "framer-motion";
import { Home, GraduationCap, HelpCircle, Monitor } from "lucide-react";

const cards = [
  { icon: Home, title: "Universities", desc: "Multi-campus, multi-programme ERP at enterprise scale with board-level analytics.", bg: "hsl(214 100% 97%)", color: "hsl(217 91% 60%)" },
  { icon: GraduationCap, title: "Colleges", desc: "Complete department and student lifecycle management with NAAC-ready reporting.", bg: "hsl(270 100% 98%)", color: "hsl(263 70% 58%)" },
  { icon: HelpCircle, title: "Coaching Institutes", desc: "CRM-first tools for high-volume lead conversion, batch management, and test tracking.", bg: "hsl(152 81% 96%)", color: "hsl(160 84% 31%)" },
  { icon: Monitor, title: "EdTech Platforms", desc: "Hybrid infrastructure blending online LMS with institution-grade ERP and analytics.", bg: "hsl(48 100% 96%)", color: "hsl(38 92% 44%)" },
];

const WhoSection = () => (
  <section className="py-[90px] px-[4%]" id="who">
    <div className="text-center mb-14">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">Who It's For</motion.div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="section-title">
        Built for Every<br />Kind of Institution
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="section-sub mx-auto">
        From a 200-seat coaching centre to a multi-campus university — Conext Campus scales without compromise.
      </motion.p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] max-w-5xl mx-auto">
      {cards.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl p-7 text-center border-[1.5px] border-border hover:border-primary hover:shadow-lg transition-all cursor-default"
        >
          <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: c.bg }}>
            <c.icon size={26} style={{ color: c.color }} />
          </div>
          <h3 className="font-heading text-sm font-bold text-foreground mb-2">{c.title}</h3>
          <p className="text-[12.5px] text-muted-foreground leading-relaxed">{c.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default WhoSection;
