import { motion } from "framer-motion";
import HeroDashboard from "./HeroDashboard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const HeroSection = () => {
  return (
    <section className="min-h-[55vh] pt-[120px] pb-10 px-[4%] flex flex-col lg:flex-row items-center gap-8 bg-hero-gradient relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-[200px] -right-[100px] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,hsl(217_91%_60%/0.08),transparent_65%)] animate-pulse pointer-events-none" />
      <div className="absolute -bottom-[150px] -left-[50px] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,hsl(263_70%_58%/0.07),transparent_65%)] pointer-events-none" />

      {/* Left content */}
      <motion.div
        className="flex-1 min-w-0 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="inline-flex items-center gap-2 bg-[hsl(214_100%_97%)] border border-[hsl(214_95%_87%)] rounded-full px-3.5 py-1.5 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold text-primary">Trusted by 500+ ambitious institutions across India</span>
        </div>

        <h1 className="font-heading text-[clamp(32px,4vw,52px)] font-black leading-[1.08] tracking-[-2px] text-foreground mb-3">
          Empowering Institutions to{" "}
          <span className="text-primary">Grow Faster</span>,
          Operate Smarter, and{" "}
          <span className="text-primary">Transform</span>{" "}
          Every Student Journey.
        </h1>

        <p className="text-[17px] text-muted-foreground max-w-[520px] leading-relaxed mb-6">
          Your counselors deserve better tools. Your students deserve better experiences.
          Your institution deserves intelligent growth.
        </p>

        <div className="flex gap-3.5 flex-wrap items-center">
          <Dialog>
            <DialogTrigger asChild>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                className="text-[14.5px] font-bold px-7 py-3.5 rounded-[10px] bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-all"
              >
                Book Personalized Demo
              </motion.button>
            </DialogTrigger>

            <DialogContent className="border-border/70 bg-background/95 p-0 shadow-2xl backdrop-blur-sm sm:max-w-[560px]">
              <div className="border-b border-border/60 px-6 py-5 sm:px-7">
                <DialogHeader className="text-left">
                  <DialogTitle className="font-heading text-2xl text-foreground">Enquiry Form</DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                    Share your institution details and our team will reach out with a tailored walkthrough.
                  </DialogDescription>
                </DialogHeader>
              </div>

              <form className="space-y-4 px-6 py-6 sm:px-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="enquiry-name" className="text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <Input id="enquiry-name" name="name" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="enquiry-phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </label>
                    <Input id="enquiry-phone" name="phone" type="tel" placeholder="Enter your number" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="enquiry-email" className="text-sm font-medium text-foreground">
                      Work Email
                    </label>
                    <Input id="enquiry-email" name="email" type="email" placeholder="name@institution.edu" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="enquiry-institution" className="text-sm font-medium text-foreground">
                      Institution
                    </label>
                    <Input id="enquiry-institution" name="institution" placeholder="Institution name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="enquiry-message" className="text-sm font-medium text-foreground">
                    Requirements
                  </label>
                  <Textarea
                    id="enquiry-message"
                    name="message"
                    placeholder="Tell us about your admissions, CRM, analytics, or automation requirements"
                    className="min-h-[120px] resize-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    We usually respond within one business day.
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center rounded-[10px] bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow transition-all"
                  >
                    Send Enquiry
                  </motion.button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          <a
            href="#modules"
            className="text-[14.5px] font-bold px-7 py-3.5 rounded-[10px] border border-border text-foreground bg-background/70 backdrop-blur-sm hover:border-primary hover:text-primary transition-all"
          >
            Start Growth Journey
          </a>
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3 mt-5 flex-wrap">
          <div className="flex -space-x-2">
            {[
              "hsl(217 91% 60%)",
              "hsl(263 70% 58%)",
              "hsl(160 84% 31%)",
              "hsl(38 92% 44%)",
            ].map((bg, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-background flex items-center justify-center text-[11px] font-bold text-white"
                style={{ background: bg }}
              >
                {["AK","PS","RM","SK"][i]}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, j) => (
                <span
                  key={j}
                  className="w-3 h-3 bg-amber-400 inline-block"
                  style={{ clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" }}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-medium">Loved by counselors, trusted by leaders</span>
          </div>
        </div>

        <div className="flex gap-7 mt-6 flex-wrap">
          {[
            { val: "10L+", label: "Students Managed" },
            { val: "500+", label: "Institutions" },
            { val: "3x", label: "Admission Conversion" },
          ].map((kpi, i) => (
            <div key={i} className="flex items-center gap-7">
              {i > 0 && <div className="w-px h-10 bg-border" />}
              <div>
                <div className="font-heading text-[26px] font-extrabold text-foreground tracking-tight">{kpi.val}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right dashboard */}
      <motion.div
        className="flex-1 min-w-0 relative z-10 w-full"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <HeroDashboard />

        {/* Floating insight card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="hidden md:flex absolute -bottom-6 -right-2 lg:-right-6 max-w-[260px] items-start gap-3 bg-background/90 backdrop-blur-md border border-border rounded-2xl shadow-panel p-4"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[hsl(var(--purple))] flex items-center justify-center flex-shrink-0 shadow-glow">
            <span className="text-white text-lg font-black leading-none">✦</span>
          </div>
          <div>
            <div className="font-heading text-[13px] font-bold text-foreground leading-tight">Real-time Insights</div>
            <div className="text-[11.5px] text-muted-foreground leading-snug mt-0.5">Smarter decisions. Better student outcomes.</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
