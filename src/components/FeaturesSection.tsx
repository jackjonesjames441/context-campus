import { motion } from "framer-motion";
import { Users, Database, FolderOpen, BarChart3, GraduationCap, Target } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Lead Management",
    description: "Capture, nurture, and convert prospective students with intelligent lead tracking and automated follow-ups.",
  },
  {
    icon: BarChart3,
    title: "Marketing Analytics",
    description: "Track campaign performance across channels. Measure ROI, optimize spend, and grow enrollments data-driven.",
  },
  {
    icon: GraduationCap,
    title: "Student Lifecycle",
    description: "From inquiry to alumni — manage the complete student journey with automated workflows and milestones.",
  },
  {
    icon: Database,
    title: "Centralized Database",
    description: "One source of truth for all campus data. Students, staff, courses, and financials unified in one platform.",
  },
  {
    icon: FolderOpen,
    title: "Document Management",
    description: "Digital document storage, e-signatures, and automated document generation for admissions and records.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Role-based access, task assignment, and real-time notifications keep your team aligned and productive.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative bg-background">
      <div className="bg-glow-radial absolute inset-0 pointer-events-none" />
      <div className="container mx-auto px-4 relative">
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
            className="inline-block text-primary text-sm font-semibold uppercase tracking-wider mb-3"
          >
            Features
          </motion.span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Enhancing Your Campus with{" "}
            <span className="text-gradient-primary">Cutting-Edge</span> Tools
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover powerful modules built specifically for education — from lead capture to enrollment analytics.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-glow-sm transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
                className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
              >
                <feature.icon className="text-primary" size={24} />
              </motion.div>
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              <motion.a
                href="#"
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-1 text-primary text-sm mt-4 font-medium opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Learn more →
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
