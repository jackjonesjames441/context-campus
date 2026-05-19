import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "We onboarded Conext across our 4 campuses and within 45 days saw a 3x jump in admission conversions. The analytics alone paid for itself in one cycle.",
    name: "Dr. Meena Sharma",
    role: "Vice Chancellor, National University",
    avatar: "MS",
    avatarBg: "hsl(214 100% 97%)",
    avatarColor: "hsl(217 91% 60%)",
  },
  {
    quote:
      "As a counselor managing 300+ students, I used to drown in spreadsheets. Now I spend 80% of my time actually guiding students, not chasing data. That shift is everything.",
    name: "Arjun Reddy",
    role: "Senior Counselor, Peak Coaching",
    avatar: "AR",
    avatarBg: "hsl(270 100% 98%)",
    avatarColor: "hsl(263 70% 58%)",
  },
  {
    quote:
      "I could see my fee receipts, attendance, and assignment deadlines from one place. My parents felt involved and I felt seen. Conext made my college journey feel organized.",
    name: "Sneha Kulkarni",
    role: "Final Year Student, Symbiosis",
    avatar: "SK",
    avatarBg: "hsl(152 81% 96%)",
    avatarColor: "hsl(160 84% 31%)",
  },
  {
    quote:
      "Our admissions team finally has visibility across every funnel stage. We hit our annual enrollment target two months early — without hiring a single new counselor.",
    name: "Karan Mehta",
    role: "Director of Admissions, Horizon Group",
    avatar: "KM",
    avatarBg: "hsl(48 100% 96%)",
    avatarColor: "hsl(38 92% 44%)",
  },
];

const VISIBLE_DESKTOP = 3;
const AUTO_MS = 5000;

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonials.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTO_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Build a triple list so we can show 3 cards starting at `index` and wrap around
  const visible = Array.from({ length: VISIBLE_DESKTOP }, (_, k) => {
    const t = testimonials[(index + k) % total];
    return { ...t, _key: `${index}-${k}` };
  });

  return (
    <section
      className="py-[90px] px-[4%] bg-[hsl(var(--slate-50))]"
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label"
        >
          Success Stories
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
        >
          Real institutions.<br />Real impact. Real transformation.
        </motion.h2>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Mobile: single-card swipe via AnimatePresence */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <TestimonialCard t={testimonials[index]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop: 3-card window */}
        <div className="hidden md:grid grid-cols-3 gap-[22px]">
          <AnimatePresence mode="popLayout">
            {visible.map((t) => (
              <motion.div
                key={t._key}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <TestimonialCard t={t} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full border border-border bg-background hover:border-primary hover:text-primary text-foreground flex items-center justify-center transition-all shadow-sm"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-7 bg-gradient-to-r from-primary to-[hsl(var(--purple))]"
                    : "w-1.5 bg-border hover:bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full border border-border bg-background hover:border-primary hover:text-primary text-foreground flex items-center justify-center transition-all shadow-sm"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="bg-background border border-border rounded-3xl p-7 relative transition-shadow hover:shadow-lg h-full">
      <span className="absolute top-5 right-6 font-heading text-[80px] font-black text-[hsl(var(--slate-100))] leading-none select-none">
        "
      </span>

      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, j) => (
          <div
            key={j}
            className="w-3.5 h-3.5 bg-amber-400"
            style={{
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
            }}
          />
        ))}
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed italic relative z-10 mb-6">
        "{t.quote}"
      </p>

      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-heading text-[13px] font-bold flex-shrink-0"
          style={{ background: t.avatarBg, color: t.avatarColor }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="font-heading text-[13px] font-bold text-foreground">{t.name}</div>
          <div className="text-[11.5px] text-muted-foreground mt-0.5">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

export default TestimonialsSection;
