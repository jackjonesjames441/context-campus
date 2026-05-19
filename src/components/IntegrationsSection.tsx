import { motion } from "framer-motion";
import { Zap, Globe, Shield, Smartphone } from "lucide-react";

const integrations = [
  { icon: Globe, label: "Google Workspace" },
  { icon: Smartphone, label: "WhatsApp" },
  { icon: Shield, label: "Payment Gateways" },
  { icon: Zap, label: "Zoom & Meet" },
];

const IntegrationsSection = () => {
  return (
    <section id="integrations" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Integrations</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 mt-3 text-foreground">
            Elevate your operations with our{" "}
            <span className="text-gradient-primary">integrations</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect seamlessly with the tools your institution already uses.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {integrations.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-card rounded-2xl p-6 flex flex-col items-center gap-3 border border-border hover:border-primary/30 hover:shadow-glow-sm transition-all cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center"
              >
                <item.icon className="text-primary" size={28} />
              </motion.div>
              <span className="text-foreground text-sm font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
