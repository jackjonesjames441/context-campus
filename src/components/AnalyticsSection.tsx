import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BarChart3, Brain, Shield, Zap } from "lucide-react";

const capabilities = [
  {
    icon: Brain,
    label: "Predictive Intelligence",
    title: "Predictive Intelligence",
    desc: "Make smarter decisions before challenges impact growth.",
    stat: "94%",
    statLabel: "forecast accuracy",
  },
  {
    icon: BarChart3,
    label: "360° Visibility",
    title: "360° Visibility",
    desc: "Track admissions, finance, academics, and placements in one unified platform.",
    stat: "12+",
    statLabel: "live dashboards",
  },
  {
    icon: Zap,
    label: "Automation Engine",
    title: "Automation Engine",
    desc: "Free your team from repetitive work and improve efficiency at every step.",
    stat: "200+",
    statLabel: "workflows automated",
  },
  {
    icon: Shield,
    label: "Enterprise Security",
    title: "Enterprise Security",
    desc: "Protect every student and institutional record with confidence.",
    stat: "100%",
    statLabel: "compliance-ready",
  },
];

const AnalyticsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.7", "end 0.5"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 0.6], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 px-[4%] bg-background relative overflow-hidden"
      id="analytics"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block text-[11px] font-bold tracking-[3px] uppercase text-primary mb-3 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5"
          >
            Why Conext
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-3xl md:text-5xl font-extrabold text-foreground leading-[1.1] tracking-tight mt-4 max-w-3xl mx-auto"
          >
            Built for institutions that want to{" "}
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-r from-primary to-[hsl(var(--purple))] bg-clip-text text-transparent"
            >
              lead the future of education.
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* Horizontal progress bar */}
        <div className="relative mb-12 hidden md:block">
          {/* Track */}
          <div className="h-1 w-full bg-border rounded-full relative">
            {/* Animated fill */}
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-[hsl(var(--cyan))] to-[hsl(var(--purple))] rounded-full"
              style={{ width: progressWidth }}
            />
          </div>

          {/* Step dots */}
          <div className="flex justify-between mt-0 relative">
            {capabilities.map((cap, i) => {
              const stepStart = i / capabilities.length;
              const dotScale = useTransform(
                scrollYProgress,
                [Math.max(0, stepStart - 0.05), stepStart + 0.05],
                [1, 1.4]
              );
              const dotOpacity = useTransform(
                scrollYProgress,
                [Math.max(0, stepStart - 0.05), stepStart + 0.05],
                [0.3, 1]
              );

              return (
                <motion.div
                  key={i}
                  className="flex flex-col items-center -mt-2.5"
                  style={{ width: `${100 / capabilities.length}%` }}
                >
                  <motion.div
                    style={{ scale: dotScale, opacity: dotOpacity }}
                    className="w-5 h-5 rounded-full bg-primary border-[3px] border-background shadow-[0_0_12px_hsl(var(--primary)/0.4)] z-10"
                  />
                  <span className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground mt-2">
                    {cap.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => {
            const stepStart = i / capabilities.length;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <StepCard cap={cap} index={i} scrollYProgress={scrollYProgress} stepStart={stepStart} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function StepCard({
  cap,
  index,
  scrollYProgress,
  stepStart,
}: {
  cap: (typeof capabilities)[number];
  index: number;
  scrollYProgress: any;
  stepStart: number;
}) {
  const borderOpacity = useTransform(
    scrollYProgress,
    [Math.max(0, stepStart - 0.05), stepStart + 0.1],
    [0, 1]
  );
  const cardScale = useTransform(
    scrollYProgress,
    [Math.max(0, stepStart - 0.05), stepStart + 0.1],
    [0.97, 1]
  );

  return (
    <motion.div
      style={{ scale: cardScale }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group relative rounded-2xl border border-border bg-card p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-500 h-full overflow-hidden"
    >
      {/* Active highlight border */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-primary pointer-events-none"
        style={{ opacity: borderOpacity }}
      />

      {/* Step number */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-heading font-black text-sm">
          {index + 1}
        </div>
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg">
          <cap.icon className="w-4 h-4 text-white" />
        </div>
      </div>

      <h3 className="font-heading text-lg font-extrabold text-foreground mb-1.5">
        {cap.title}
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
        {cap.desc}
      </p>

      {/* Stat */}
      <div className="flex items-baseline gap-1.5 pt-3 border-t border-border">
        <span className="font-heading text-2xl font-black text-primary">
          {cap.stat}
        </span>
        <span className="text-[10px] text-muted-foreground font-medium">
          {cap.statLabel}
        </span>
      </div>
    </motion.div>
  );
}

export default AnalyticsSection;
