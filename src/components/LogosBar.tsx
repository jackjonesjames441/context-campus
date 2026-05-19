import { motion } from "framer-motion";

const logos = ["Amity University", "Manipal Group", "FIITJEE", "Symbiosis", "Career Launcher", "IMS Learning"];

const LogosBar = () => (
  <div className="py-9 px-[4%] bg-[hsl(var(--slate-50))] border-b border-border">
    <div className="flex items-center justify-center gap-12 flex-wrap">
      <span className="text-xs text-muted-foreground font-medium">Trusted by leading institutions</span>
      {logos.map((name, i) => (
        <motion.span
          key={name}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="font-heading text-sm font-bold text-[hsl(var(--slate-300))]"
        >
          {name}
        </motion.span>
      ))}
    </div>
  </div>
);

export default LogosBar;
