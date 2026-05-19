import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Director of Admissions, Westfield University",
    text: "Conext Campus transformed our enrollment process. We've seen a 40% increase in lead conversion since implementing the platform.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "Marketing Head, EduTech Academy",
    text: "The marketing analytics alone are worth it. We finally know which campaigns drive real enrollments, not just clicks.",
    rating: 5,
  },
];

const counterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 0.5 },
  }),
};

const CommunitySection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Community</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-3 mb-4 text-foreground">
              Be a part of our{" "}
              <span className="text-gradient-primary">vibrant</span> community
            </h2>
            <p className="text-muted-foreground text-lg">
              Join 500+ educational institutions already using Conext Campus to modernize their operations and grow enrollments.
            </p>

            <div className="flex gap-8 mt-8">
              {[
                { value: "500+", label: "Institutions" },
                { value: "2M+", label: "Students managed" },
                { value: "98%", label: "Satisfaction" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={counterVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-heading font-bold text-primary">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="bg-background rounded-2xl p-6 border border-border hover:border-primary/20 transition-all shadow-sm"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.08 }}
                    >
                      <Star size={16} className="fill-primary text-primary" />
                    </motion.div>
                  ))}
                </div>
                <Quote size={20} className="text-primary/30 mb-2" />
                <p className="text-foreground text-sm leading-relaxed mb-4">{t.text}</p>
                <div>
                  <div className="font-medium text-foreground text-sm">{t.name}</div>
                  <div className="text-muted-foreground text-xs">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
