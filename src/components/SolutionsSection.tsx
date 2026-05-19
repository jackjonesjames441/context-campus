import { motion } from "framer-motion";
import { Code2, Terminal, Cloud, Cpu } from "lucide-react";

const solutions = [
  {
    icon: Code2,
    title: "API-First Architecture",
    description: "Build custom integrations with our comprehensive REST API. Connect any third-party system to your campus.",
  },
  {
    icon: Terminal,
    title: "Custom Dashboards",
    description: "Create personalized dashboards for admissions, finance, and academic teams with drag-and-drop widgets.",
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    description: "Fully cloud-hosted with 99.9% uptime SLA. No servers to manage, automatic updates, and global CDN.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Insights",
    description: "Predictive enrollment analytics, automated lead scoring, and intelligent campaign recommendations.",
  },
];

const SolutionsSection = () => {
  return (
    <section id="solutions" className="py-24 relative bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Solutions</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 mt-3 text-foreground">
            Immediate Solutions,{" "}
            <span className="text-gradient-primary">Lightening</span> Your Load
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Purpose-built tools that eliminate manual work and give your team superpowers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-background rounded-2xl p-8 flex gap-5 items-start border border-border hover:border-primary/30 hover:shadow-glow-sm transition-all"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"
              >
                <s.icon className="text-primary" size={26} />
              </motion.div>
              <div>
                <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
