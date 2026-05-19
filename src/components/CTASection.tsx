import { motion } from "framer-motion";
import { GraduationCap, Building2, Sparkles } from "lucide-react";

const CTASection = () => (
  <section
    id="cta"
    className="py-14 px-[4%] relative overflow-hidden"
  >
    <div className="relative max-w-6xl mx-auto rounded-[32px] overflow-hidden shadow-panel">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,hsl(217_91%_60%)_0%,hsl(245_75%_55%)_50%,hsl(263_70%_58%)_100%)]" />

      {/* Soft blobs */}
      <div className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-10 w-[480px] h-[480px] rounded-full bg-[hsl(263_70%_70%/0.35)] blur-3xl pointer-events-none" />

      {/* Floating icons */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center hidden md:flex"
      >
        <GraduationCap className="text-white" size={26} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-20 w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 items-center justify-center hidden md:flex"
      >
        <Sparkles className="text-white" size={20} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 right-12 w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 items-center justify-center hidden md:flex"
      >
        <Building2 className="text-white" size={28} />
      </motion.div>

      <div className="relative z-10 px-6 md:px-16 py-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 rounded-full px-4 py-1.5 mb-5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[11px] font-bold tracking-[2px] uppercase text-white">Get Started</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-2xl md:text-4xl lg:text-5xl font-black text-white leading-[1.05] tracking-tight max-w-2xl mx-auto"
        >
          The future of education<br className="hidden md:block" /> management starts here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/80 text-base md:text-lg max-w-xl mx-auto mt-4 leading-relaxed"
        >
          Join forward-thinking institutions building smarter campuses, happier students, and stronger growth with ConextCampus.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex gap-3.5 justify-center flex-wrap mt-7"
        >
          <a
            href="#"
            className="text-[14.5px] font-bold bg-white text-[hsl(217_91%_45%)] px-6 py-2.5 rounded-[10px] hover:bg-white/95 hover:-translate-y-0.5 transition-all shadow-[0_8px_30px_-4px_rgb(0_0_0/0.25)]"
          >
            Schedule My Demo
          </a>
          <a
            href="#"
            className="text-[14.5px] font-semibold text-white border-[1.5px] border-white/40 px-6 py-2.5 rounded-[10px] hover:bg-white/10 hover:border-white/80 transition-all"
          >
            Start Free Trial
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default CTASection;
