const linkGroups = [
  {
    title: "Platform",
    links: ["Platform", "Modules", "Analytics", "Integrations", "Security"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Success Stories", "Contact", "Press"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help Center", "Webinars", "Partner Program", "Privacy"],
  },
];

const Footer = () => (
  <footer className="bg-[hsl(222_47%_11%)] border-t border-[hsl(0_0%_100%/0.06)] pt-16 pb-8 px-[4%]">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_2fr_1.2fr] gap-10">
        {/* Brand */}
        <div>
          <a href="#" className="font-heading text-xl font-extrabold text-white">
            Conext<span className="text-primary">Campus</span>
          </a>
          <p className="text-[13.5px] text-white/50 mt-3 leading-relaxed max-w-[300px]">
            Built for institutions shaping the next generation.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-3 gap-6">
          {linkGroups.map((group) => (
            <div key={group.title}>
              <div className="font-heading text-[12px] font-bold tracking-[2px] uppercase text-white/90 mb-4">
                {group.title}
              </div>
              <ul className="space-y-2.5">
                {group.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-white/45 hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div>
          <div className="font-heading text-[12px] font-bold tracking-[2px] uppercase text-white/90 mb-4">
            Stay in the loop
          </div>
          <p className="text-[13px] text-white/45 mb-4 leading-relaxed">
            Education insights, product updates, and growth playbooks — once a month.
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="you@institution.edu"
              className="flex-1 bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-[13px] px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-primary/60 transition-colors"
            />
            <button
              type="submit"
              className="text-[13px] font-bold bg-gradient-to-r from-primary to-[hsl(var(--purple))] text-white px-4 py-2.5 rounded-lg hover:opacity-95 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="text-xs text-white/30">
          © 2026 Conext Campus Technologies Pvt. Ltd. All rights reserved.
        </div>
        <div className="flex gap-5 text-xs text-white/30">
          <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
          <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
          <a href="#" className="hover:text-white/70 transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
