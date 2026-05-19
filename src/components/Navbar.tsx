import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/conext-campus-logo.png";

const navLinks = [
  { label: "Platform", href: "#analytics" },
  { label: "Modules", href: "#modules" },
  { label: "Success Stories", href: "#testimonials" },
  { label: "Resources", href: "#who" },
  { label: "Company", href: "#cta" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-glass border-b border-border h-24 flex items-center"
    >
      <div className="w-full flex items-center justify-between px-[4%]">
        <a href="#" className="flex items-center" aria-label="ConextCampus home">
          <img src={logo} alt="ConextCampus" className="h-20 w-auto object-contain" />
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <a
                href={link.href}
                className="text-[13.5px] font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="#"
            className="text-[13px] font-semibold px-[18px] py-2 rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
          >
            Sign in
          </a>
          <a
            href="#"
            className="text-[13px] font-semibold px-[18px] py-2 rounded-lg bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-all"
          >
            Book a Demo
          </a>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-16 left-0 right-0 bg-background border-b border-border px-[4%] pb-4 md:hidden overflow-hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="block py-2 text-muted-foreground hover:text-primary text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <a href="#" className="block mt-2 text-sm bg-primary text-primary-foreground px-5 py-2 rounded-lg font-semibold text-center">
              Book a Demo
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
